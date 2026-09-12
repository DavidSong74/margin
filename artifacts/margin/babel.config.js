module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      [
        "babel-preset-expo",
        {
          unstable_transformImportMeta: true,
          // Disable babel-preset-expo's own auto-detection of the reanimated/worklets
          // plugin: with duplicate react-native-reanimated/react-native-worklets
          // installs in this pnpm workspace, its `hasModule` check can resolve a
          // different copy per file, adding both `react-native-worklets/plugin` and
          // `react-native-reanimated/plugin` for the same file ("Duplicate
          // plugin/preset detected"). We add the one plugin we actually want below.
          reanimated: false,
        },
      ],
    ],
    plugins: [
      ["react-native-worklets/plugin", {}, "react-native-worklets"],
    ],
  };
};
