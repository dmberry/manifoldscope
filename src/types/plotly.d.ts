// SPDX-License-Identifier: GPL-3.0-or-later
import "plotly.js";

// Plotly supports marker.cmid, but @types/plotly.js omits it.
declare module "plotly.js" {
  interface PlotMarker {
    cmid?: number;
  }
}
