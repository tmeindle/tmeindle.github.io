import { pluginSass } from '@rsbuild/plugin-sass';
import main from '@stack/storybook-config/main';

export default {
  ...main,
  stories: ['../stories/**/*.stories.@(mdx|js|jsx|ts|tsx)'],
  async rsbuildFinal(config, options) {
    const resolved = (await main.rsbuildFinal?.(config, options)) ?? config;
    // Match the automatic JSX runtime selected by the project's TypeScript configuration.
    resolved.tools ??= {};
    const { swc } = resolved.tools;
    resolved.tools.swc = [...[swc ?? []].flat(), { jsc: { transform: { react: { runtime: 'automatic' } } } }];
    resolved.plugins = [...(resolved.plugins ?? []), pluginSass({ sassLoaderOptions: { api: 'modern' } })];
    return resolved;
  },
} satisfies typeof main;
