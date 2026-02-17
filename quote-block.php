<?php
/**
 * Plugin Name:       Quote Block - Customise Quotation Area
 * Description:       A modern and flexible Quote Block for Gutenberg — perfect for testimonials, highlights, and inspirational quotes.
 * Version:           1.0.0
 * Requires at least: 6.7
 * Tested up to:      6.9
 * Requires PHP:      7.4
 * Author:            The WordPress Contributors
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       quote-block
 *
 * @package CreateBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

function create_block_quote_block_block_init() {
	wp_register_block_types_from_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
}
add_action( 'init', 'create_block_quote_block_block_init' );

function cta_enqueue_remix_icon() {
    wp_enqueue_style(
        'remixicon',
        plugins_url( 'assets/remixicon.css', __FILE__ ),
        [],
        '3.5.0'
    );
}
add_action( 'enqueue_block_assets', 'cta_enqueue_remix_icon' );

