// Every docs page as Markdown in one file, in menu order, for coding agents and language models.
import type { APIRoute } from 'astro';
import { llmsFullTxt } from '../llms';

export const GET: APIRoute = async () => new Response(await llmsFullTxt(), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
