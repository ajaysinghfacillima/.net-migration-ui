# Dependency audit record

Audit command: `npm audit --json`

Audit result on 2026-08-25: 21 findings (17 high, 4 moderate, 0 critical).

The findings are primarily transitive React Native/Metro/CLI issues tied to the approved React Native 0.73.2 compatibility line. npm reports major-version fixes such as React Native 0.87.0 and TypeScript ESLint 8.x. Those upgrades cannot be applied independently because the approved design requires the native toolchain and platform matrix to remain compatible.

Release disposition: **blocked pending platform-owner decision**. No high-severity finding is silently accepted. The owner must either approve a coordinated React Native/toolchain upgrade with Android/iOS regression evidence or provide a time-bounded exception with compensating controls before release.
