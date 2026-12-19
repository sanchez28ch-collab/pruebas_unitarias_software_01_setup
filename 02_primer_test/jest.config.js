const { createDefaultPreset } = require("ts-jest");

const tsJestTransformCfg = createDefaultPreset({
    tsconfig: "tsconfig.test.json"
}).transform;

module.exports = {
    testEnvironment: "node",
    preset: "ts-jest",
    transform: {
        ...tsJestTransformCfg,
    },
};
