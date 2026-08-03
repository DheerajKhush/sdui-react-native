# Project Rules

- This is a Server-Driven UI assignment. The JSON schema is the core deliverable and should not be silently changed without flagging it to the user.
- Every component in the registry must have a documented prop contract. Keep the component registry documentation up to date as types evolve.
- Unknown component types must never crash the app. They should fall through to a visible but harmless fallback view and log the unrecognized type.
- The static hardcoded comparison screen will be built later for benchmarking, so the SDUI renderer should remain decoupled enough to support a fair comparison with the same design system, image loading strategy, and navigation behavior.
- Commit after each meaningful unit of work with a clear message so the history remains readable.
