import { SPHttpClient } from '@microsoft/sp-http';
import { ApplicationCustomizerContext } from '@microsoft/sp-application-base';

export interface NavNode {
  Id: number;
  Title: string;
  Url: string;
  IsExternal: boolean;
  Children?: NavNode[];
}

const cache = new Map<string, NavNode[]>();

export async function getTopNav(
  hubUrl: string,
  ctx: ApplicationCustomizerContext
): Promise<NavNode[]> {

  if (cache.has(hubUrl)) {
    return cache.get(hubUrl)!;
  }

  const res = await ctx.spHttpClient.get(
    `${hubUrl}/_api/web/navigation/TopNavigationBar`,
    SPHttpClient.configurations.v1
  );

  const json = await res.json();
  const data = (json.value || []).map(mapNode);
  cache.set(hubUrl, data);
  return data;
}

function mapNode(n: any): NavNode {
  return {
    Id: n.Id,
    Title: n.Title,
    Url: n.Url,
    IsExternal: n.IsExternal,
    Children: (n.Children || []).map(mapNode)
  };
}