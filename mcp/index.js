#!/usr/bin/env node
import { BDS_CATALOG } from './catalog.js';

/**
 * Official Blueward Design System (BDS) Model Context Protocol (MCP) Server
 * Standard JSON-RPC 2.0 over Stdio
 */

const TOOLS = [
  {
    name: "bds_list_components",
    description: "블루어드 디자인 시스템(BDS)에 등록된 모든 19종 UI 컴포넌트 목록과 카테고리(대시보드, SAP/ERP, 기본 UI)를 조회합니다.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "선택적 카테고리 필터 ('Dashboard Suite' | 'SAP & ERP Suite' | 'Core UI' | 'Enterprise Suite')"
        }
      }
    }
  },
  {
    name: "bds_get_component_spec",
    description: "특정 BDS 컴포넌트의 상세 Props 인터페이스, TypeScript 타입, 속성 설명 및 즉시 복사 가능한 React JSX 예제 코드를 가져옵니다.",
    inputSchema: {
      type: "object",
      properties: {
        componentName: {
          type: "string",
          description: "조회할 컴포넌트 이름 (예: BdsStatCard, BdsDataTable, BdsDateRangePicker, BdsObjectHeader, BdsActivityFeed, BdsModal)"
        }
      },
      required: ["componentName"]
    }
  },
  {
    name: "bds_search_components",
    description: "자연어 의도(예: '서버 에러 실시간 로그', 'KPI 지표 카드', 'SAP 결재 헤더')에 따라 가장 적합한 BDS 컴포넌트와 사용법을 추천합니다.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "구현하고자 하는 UI 기능 또는 화면에 대한 자연어 설명"
        }
      },
      required: ["query"]
    }
  },
  {
    name: "bds_get_dashboard_template",
    description: "관제 대시보드(AIOps Observability) 등 완제품 수준의 풀페이지 React 화면 템플릿 코드를 통째로 가져옵니다.",
    inputSchema: {
      type: "object",
      properties: {
        templateType: {
          type: "string",
          enum: ["aiops_observability", "executive_kpi", "sap_fiori_procurement"],
          default: "aiops_observability",
          description: "가져올 대시보드 템플릿 종류"
        }
      }
    }
  },
  {
    name: "bds_get_tokens",
    description: "블루어드 디자인 시스템의 공식 브랜드 컬러(#0066FF, #00C2FF), 사파이어 다크 서피스, 폰트(Pretendard), 테두리 둥글기 토큰을 조회합니다.",
    inputSchema: {
      type: "object",
      properties: {}
    }
  }
];

function handleToolCall(name, args) {
  switch (name) {
    case "bds_list_components": {
      const category = args?.category;
      let list = Object.entries(BDS_CATALOG.components).map(([compName, data]) => ({
        name: compName,
        category: data.category,
        description: data.description
      }));
      if (category) {
        list = list.filter(c => c.category.toLowerCase().includes(category.toLowerCase()));
      }
      return {
        total: list.length,
        components: list
      };
    }

    case "bds_get_component_spec": {
      const comp = BDS_CATALOG.components[args.componentName];
      if (!comp) {
        return {
          error: `컴포넌트 '${args.componentName}'을(를) 찾을 수 없습니다. bds_list_components를 통해 사용 가능한 컴포넌트 목록을 확인하세요.`
        };
      }
      return {
        name: args.componentName,
        ...comp,
        importStatement: `import { ${args.componentName} } from 'blueward-design-system';`
      };
    }

    case "bds_search_components": {
      const query = (args.query || "").toLowerCase();
      const results = Object.entries(BDS_CATALOG.components)
        .map(([compName, data]) => {
          let score = 0;
          if (compName.toLowerCase().includes(query)) score += 10;
          if (data.description.toLowerCase().includes(query)) score += 5;
          if (data.category.toLowerCase().includes(query)) score += 3;
          return { name: compName, ...data, score };
        })
        .filter(r => r.score > 0)
        .sort((a, b) => b.score - a.score);

      return {
        query: args.query,
        matchCount: results.length,
        recommendations: results.map(r => ({
          name: r.name,
          category: r.category,
          description: r.description,
          example: r.example
        }))
      };
    }

    case "bds_get_dashboard_template": {
      const type = args?.templateType || "aiops_observability";
      const code = BDS_CATALOG.templates[type] || BDS_CATALOG.templates.aiops_observability;
      return {
        templateType: type,
        code: code
      };
    }

    case "bds_get_tokens": {
      return BDS_CATALOG.tokens;
    }

    default:
      return { error: `알 수 없는 도구 호출: ${name}` };
  }
}

// JSON-RPC Stdio Loop
let buffer = "";

process.stdin.on("data", (chunk) => {
  buffer += chunk.toString();
  const lines = buffer.split("\n");
  buffer = lines.pop(); // keep last incomplete line

  for (const line of lines) {
    if (!line.trim()) continue;
    try {
      const request = JSON.parse(line.trim());
      const response = handleJsonRpc(request);
      if (response) {
        process.stdout.write(JSON.stringify(response) + "\n");
      }
    } catch (err) {
      // ignore parse error or report jsonrpc error
    }
  }
});

function handleJsonRpc(req) {
  const { id, method, params } = req;

  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: {
          name: "bds-mcp-server",
          version: "1.0.0"
        }
      }
    };
  }

  if (method === "tools/list") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        tools: TOOLS
      }
    };
  }

  if (method === "tools/call") {
    const { name, arguments: toolArgs } = params;
    const res = handleToolCall(name, toolArgs);
    return {
      jsonrpc: "2.0",
      id,
      result: {
        content: [
          {
            type: "text",
            text: JSON.stringify(res, null, 2)
          }
        ]
      }
    };
  }

  if (method === "ping") {
    return { jsonrpc: "2.0", id, result: {} };
  }

  return null;
}
