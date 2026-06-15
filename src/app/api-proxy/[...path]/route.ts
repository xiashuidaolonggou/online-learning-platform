import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = 'http://localhost:3000';

export async function GET(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const params = await context.params;
  return proxyRequest(request, params.path);
}

export async function POST(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const params = await context.params;
  return proxyRequest(request, params.path);
}

export async function PUT(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const params = await context.params;
  return proxyRequest(request, params.path);
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const params = await context.params;
  return proxyRequest(request, params.path);
}

async function proxyRequest(request: NextRequest, path: string[]) {
  const pathString = path.join('/');
  const url = new URL(`/api/${pathString}`, BACKEND_URL);
  
  // 复制查询参数
  request.nextUrl.searchParams.forEach((value, key) => {
    url.searchParams.append(key, value);
  });

  // 准备请求选项
  const options: RequestInit = {
    method: request.method,
    headers: {},
  };

  // 复制请求头（除了host）
  request.headers.forEach((value, key) => {
    if (key.toLowerCase() !== 'host') {
      (options.headers as Record<string, string>)[key] = value;
    }
  });

  // 如果有请求体，复制它
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    const body = await request.text();
    if (body) {
      options.body = body;
    }
  }

  try {
    // 发送请求到后端
    const backendResponse = await fetch(url.toString(), options);
    
    // 创建响应
    const response = new NextResponse(backendResponse.body, {
      status: backendResponse.status,
      statusText: backendResponse.statusText,
    });

    // 复制响应头
    backendResponse.headers.forEach((value, key) => {
      response.headers.set(key, value);
    });

    return response;
  } catch (error) {
    console.error('代理请求失败:', error);
    return NextResponse.json(
      { error: '无法连接到后端服务器，请确保后端服务正在运行' },
      { status: 503 }
    );
  }
}
