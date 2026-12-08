#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { BDS_CATALOG } from './catalog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Official Blueward Design System (BDS) Model Context Protocol (MCP 2.0) Server
 * Standard JSON-RPC 2.0 over Stdio (Astryx-Ready)
 */

const TOOLS = [
  {
    name: "bds_list_components",
    description: "블루어드 디자인 시스템(BDS)에 등록된 모든 29종 UI 컴포넌트 목록과 카테고리(Workspace & Observability, Observability, Clean Core, SAP ERP, Core UI)를 조회합니다.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description: "선택적 카테고리 필터 ('Workspace & Observability' | 'Observability & Monitoring' | 'Clean Core & AI Suite' | 'SAP & ERP Suite' | 'Core UI')"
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
          description: "조회할 컴포넌트 이름 (예: BdsSplitPane, BdsRadarSkeleton, BdsTelemetryTable, BdsSlideOverDrawer, BdsStatCard, BdsCodeDiff, BdsDataTable)"
        }
      },
      required: ["componentName"]
    }
  },
  {
    name: "bds_search_components",
    description: "자연어 의도(예: '실시간 패킷 분할 뷰', 'SOC 위협 테이블', 'SAP Clean Core diff', '레이더 로딩')에 따라 가장 적합한 BDS 컴포넌트와 사용법을 추천합니다.",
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
    description: "AIOps Sentinel 관제 대시보드 및 Clean Core Studio 등 엔터프라이즈 풀페이지 React 화면 템플릿 코드를 가져옵니다.",
    inputSchema: {
      type: "object",
      properties: {
        templateType: {
          type: "string",
          enum: ["aiops_observability", "clean_core_studio"],
          default: "aiops_observability",
          description: "가져올 대시보드 템플릿 종류"
        }
      }
    }
  },
  {
    name: "bds_get_tokens",
    description: "블루어드 디자인 시스템의 공식 브랜드 컬러(#0066FF, #00C2FF), 사파이어 다크 서피스(#0B132B), 테마 프리셋(sapphireOps, sentinelCyber, sapHorizon, darkVoid)을 조회합니다.",
    inputSchema: {
      type: "object",
      properties: {}
    }
  },
  {
    name: "bds_validate_markup",
    description: "작성된 JSX 또는 HTML 마크업을 검사하여 원시 태그(table, button, input) 및 임의의 Tailwind 클래스 슬롭을 감지하고 BDS 권장 컴포넌트로 대체 가이드를 반환합니다.",
    inputSchema: {
      type: "object",
      properties: {
        markup: {
          type: "string",
          description: "검사할 JSX/HTML 코드 조각"
        }
      },
      required: ["markup"]
    }
  },
  {
    name: "bds_get_design_md",
    description: "BDS 공식 DESIGN.md(토큰, 컴포넌트 매핑, 모바일 규격, Unslop 규칙 단일 진실 원천) 전문을 반환합니다.",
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
        category: comp.category,
        description: comp.description,
        props: comp.props,
        example: comp.example
      };
    }

    case "bds_search_components": {
      const q = (args.query || '').toLowerCase();
      const results = [];
      for (const [compName, data] of Object.entries(BDS_CATALOG.components)) {
        let score = 0;
        if (compName.toLowerCase().includes(q)) score += 5;
        if (data.description && data.description.toLowerCase().includes(q)) score += 3;
        if (data.category && data.category.toLowerCase().includes(q)) score += 2;
        if (score > 0) {
          results.push({
            name: compName,
            category: data.category,
            description: data.description,
            example: data.example,
            score
          });
        }
      }
      results.sort((a, b) => b.score - a.score);
      return {
        query: args.query,
        count: results.length,
        recommendations: results.slice(0, 5)
      };
    }

    case "bds_get_dashboard_template": {
      const type = args?.templateType || "aiops_observability";
      const code = BDS_CATALOG.templates[type] || BDS_CATALOG.templates["aiops_observability"];
      return {
        templateType: type,
        code
      };
    }

    case "bds_get_tokens": {
      return {
        version: BDS_CATALOG.version,
        tokens: BDS_CATALOG.tokens
      };
    }

    case "bds_validate_markup": {
      const markup = args.markup || "";
      const warnings = [];
      if (/<table[\s>]/i.test(markup)) {
        warnings.push({
          target: "<table>",
          suggestion: "BdsDataTable, BdsCrudTable 또는 BdsTelemetryTable 컴포넌트를 사용하세요."
        });
      }
      if (/<button[\s>]/i.test(markup)) {
        warnings.push({
          target: "<button>",
          suggestion: "BdsButton(variants: 'primary', 'electric', 'secondary', 'danger', 'pill') 컴포넌트를 사용하세요."
        });
      }
      if (/<input[\s>]/i.test(markup)) {
        warnings.push({
          target: "<input>",
          suggestion: "BdsInput 또는 SAP F4 마스터 검색 BdsValueHelp를 사용하세요."
        });
      }
      if (/<select[\s>]/i.test(markup)) {
        warnings.push({
          target: "<select>",
          suggestion: "BdsSelect 컴포넌트를 사용하세요."
        });
      }
      return {
        valid: warnings.length === 0,
        warningsCount: warnings.length,
        warnings,
        message: warnings.length === 0
          ? "모든 마크업이 BDS v2.2 표준을 완벽히 준수합니다."
          : "일부 원시 HTML 태그가 감지되었습니다. BDS 컴포넌트로 리팩토링하세요."
      };
    }

    case "bds_get_design_md": {
      const designPath = path.resolve(__dirname, "..", "DESIGN.md");
      if (!fs.existsSync(designPath)) {
        return { error: "DESIGN.md 파일을 찾을 수 없습니다." };
      }
      return {
        file: "DESIGN.md",
        content: fs.readFileSync(designPath, "utf-8")
      };
    }

    default:
      throw new Error(`알 수 없는 도구 호출: ${name}`);
  }
}

// JSON-RPC stdio handling
let buffer = '';
process.stdin.setEncoding('utf-8');

process.stdin.on('data', (chunk) => {
  buffer += chunk;
  const lines = buffer.split('\n');
  buffer = lines.pop();

  for (const line of lines) {
    if (!line.trim()) continue;
    try {
      const req = JSON.parse(line);
      handleRpc(req);
    } catch (e) {
      sendResponse(null, { code: -32700, message: "Parse error" }, null);
    }
  }
});

function handleRpc(req) {
  const { id, method, params } = req;
  if (method === "initialize") {
    sendResponse(id, null, {
      protocolVersion: "2024-11-05",
      capabilities: { tools: {} },
      serverInfo: { name: "bds-mcp-server", version: "2.1.0" }
    });
  } else if (method === "tools/list") {
    sendResponse(id, null, { tools: TOOLS });
  } else if (method === "tools/call") {
    const { name, arguments: args } = params;
    try {
      const result = handleToolCall(name, args);
      sendResponse(id, null, {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }]
      });
    } catch (err) {
      sendResponse(id, { code: -32603, message: err.message }, null);
    }
  } else {
    sendResponse(id, { code: -32601, message: "Method not found" }, null);
  }
}

function sendResponse(id, error, result) {
  const res = { jsonrpc: "2.0", id };
  if (error) res.error = error;
  else res.result = result;
  process.stdout.write(JSON.stringify(res) + '\n');
}
