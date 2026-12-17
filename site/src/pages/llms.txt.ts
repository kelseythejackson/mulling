// https://llmstxt.org: a short Markdown guide to Mulling and its docs pages, for coding agents and language models.
import type { APIRoute } from 'astro';
import { llmsTxt } from '../llms';

export const GET: APIRoute = async () => new Response(await llmsTxt(), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
