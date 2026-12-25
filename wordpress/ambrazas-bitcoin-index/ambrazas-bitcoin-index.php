<?php
/**
 * Plugin Name: Ambrazas Bitcoin Index
 * Plugin URI: https://ambrazas.lt/bitcoin/
 * Description: Įterpkite bitkoino kainos indekso kortelę trumpuoju kodu [ambrazas_bitcoin_index].
 * Version: 1.0.0
 * Author: Tomas Ambrazas
 * Author URI: https://ambrazas.lt/
 * License: GPL-2.0-or-later
 * Requires PHP: 7.4
 */
defined( 'ABSPATH' ) || exit;
function ambrazas_bitcoin_index_card( $atts ) {
    $atts = shortcode_atts( array( 'lang' => 'lt' ), $atts, 'ambrazas_bitcoin_index' );
    $base = 'en' === $atts['lang'] ? 'https://ambrazas.lt/en/bitcoin/' : 'https://ambrazas.lt/bitcoin/';
    return '<iframe title="Ambrazas Bitcoin Index" src="' . esc_url( $base . 'widget.html' ) . '" width="100%" height="230" loading="lazy" referrerpolicy="no-referrer" style="border:0;width:100%;max-width:480px"></iframe>';
}
add_shortcode( 'ambrazas_bitcoin_index', 'ambrazas_bitcoin_index_card' );
