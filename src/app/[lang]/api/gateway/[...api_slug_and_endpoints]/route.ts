import { API_URLS } from '@/config/api-urls';
import { Cookies } from '@/utilities';
import axios from 'axios';
import type { NextRequest } from 'next/server';

const TOKEN_COOKIE_NAME = '_Secure-mart-auth.session.token';

function constructTargetUrl(
  apiSlug: string,
  endpoints: string[],
  searchParams: URLSearchParams,
): string {
  const targetBaseUrl = API_URLS[apiSlug];
  const targetEndpoint = endpoints
    .map((endpoint) => {
      if (endpoint !== apiSlug) {
        return endpoint;
      }
    })
    .join('/');
  const url = `${targetBaseUrl}/${targetEndpoint}`.replace(/\/+/g, '/');
  return `${url}?${searchParams.toString()}`;
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ api_slug_and_endpoints: string[] }> },
) {
  const { api_slug_and_endpoints } = await params;
  const searchParams = req.nextUrl.searchParams;
  const apiSlug = api_slug_and_endpoints[0];
  const headers = new Headers(req.headers);

  const { get } = await Cookies();
  const token = get(TOKEN_COOKIE_NAME)?.value;

  let headersList = {};

  headers.forEach((value, key) => {
    headersList = { ...headersList, [key]: value };
  });

  if (!API_URLS[apiSlug]) {
    return Response.json({ message: 'Invalid API', code: 404 }, { status: 404 });
  }

  const targetUrl = constructTargetUrl(apiSlug, api_slug_and_endpoints, searchParams);

  try {
    const response = await axios.get(targetUrl, {
      headers: {
        ...headersList,
        Authorization: token,
        host: undefined,
        gateway_authorization: undefined,
      },
      withCredentials: true,
    });

    return Response.json(response.data, { status: response.status });
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ api_slug_and_endpoints: string[] }> },
) {
  const { api_slug_and_endpoints } = await params;
  const searchParams = req.nextUrl.searchParams;
  const apiSlug = api_slug_and_endpoints[0];
  const headers = new Headers(req.headers);

  let headersList = {};

  headers.forEach((value, key) => {
    headersList = { ...headersList, [key]: value };
  });

  if (!API_URLS[apiSlug]) {
    return Response.json({ message: 'Invalid API', code: 404 }, { status: 404 });
  }

  const targetUrl = constructTargetUrl(apiSlug, api_slug_and_endpoints, searchParams);

  const input = await req.body!.getReader().read();
  const decoder = new TextDecoder();
  let bodyString = decoder.decode(input.value);
  bodyString = bodyString.replace(/'([^']*)'/g, '"$1"');
  const body = JSON.parse(bodyString);

  try {
    const response = await axios.post(targetUrl, body, {
      headers: { ...headersList, host: undefined, gateway_authorization: undefined },
    });

    return Response.json(response.data, { status: response.status });
  } catch (error) {
    return handleError(error);
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ api_slug_and_endpoints: string[] }> },
) {
  const { api_slug_and_endpoints } = await params;
  const searchParams = req.nextUrl.searchParams;
  const apiSlug = api_slug_and_endpoints[0];
  const headers = new Headers(req.headers);

  let headersList = {};

  headers.forEach((value, key) => {
    headersList = { ...headersList, [key]: value };
  });

  if (!API_URLS[apiSlug]) {
    return Response.json({ message: 'Invalid API', code: 404 }, { status: 404 });
  }

  const targetUrl = constructTargetUrl(apiSlug, api_slug_and_endpoints, searchParams);

  const input = await req.body!.getReader().read();
  const decoder = new TextDecoder();
  let bodyString = decoder.decode(input.value);
  bodyString = bodyString.replace(/'([^']*)'/g, '"$1"');
  const body = JSON.parse(bodyString);

  try {
    const response = await axios.put(targetUrl, body, {
      headers: { ...headersList, host: undefined, gateway_authorization: undefined },
    });

    return Response.json(response.data, { status: response.status });
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ api_slug_and_endpoints: string[] }> },
) {
  const { api_slug_and_endpoints } = await params;
  const searchParams = req.nextUrl.searchParams;
  const apiSlug = api_slug_and_endpoints[0];
  const headers = new Headers(req.headers);

  let headersList = {};

  headers.forEach((value, key) => {
    headersList = { ...headersList, [key]: value };
  });

  if (!API_URLS[apiSlug]) {
    return Response.json({ message: 'Invalid API', code: 404 }, { status: 404 });
  }

  const targetUrl = constructTargetUrl(apiSlug, api_slug_and_endpoints, searchParams);

  try {
    const response = await axios.delete(targetUrl, {
      headers: { ...headersList, host: undefined, gateway_authorization: undefined },
    });

    return Response.json(response.data, { status: response.status });
  } catch (error) {
    return handleError(error);
  }
}

function handleError(error: any) {
  if (axios.isAxiosError(error) && error.response) {
    return Response.json(error.response.data, { status: error.response.status });
  } else {
    return Response.json({ message: 'Server internal error', code: 500 }, { status: 500 });
  }
}
