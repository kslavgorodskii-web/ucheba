#!/bin/sh
# Собирает index.html из исходников
cd "$(dirname "$0")" || exit 1
{ cat head2.html; echo '<script>'; cat b_q1.js b_q2.js b_q3.js c_tickets.js d_extra.js g_core.js r_ref.js h_engine.js i_ui.js p_profile.js x_motion.js; echo '</script></body></html>'; } > index.html
