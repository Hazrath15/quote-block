<?php
// This file is generated. Do not modify it manually.
return array(
	'quote-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/quote-block',
		'version' => '1.0.0',
		'title' => 'Quote Block',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'A modern and flexible Quote Block for Gutenberg.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false,
			'align' => array(
				'left',
				'right',
				'full'
			)
		),
		'attributes' => array(
			'layoutStyle' => array(
				'type' => 'string',
				'default' => 'default'
			),
			'quote' => array(
				'type' => 'string',
				'default' => 'The man who comes back through the door in the wall will never be quite the same as the man who went out.'
			),
			'cite' => array(
				'type' => 'string',
				'default' => 'Aldous Huxley'
			),
			'iconSource' => array(
				'type' => 'string',
				'default' => 'svg'
			),
			'remixIcon' => array(
				'type' => 'string',
				'default' => 'ri-double-quotes-l'
			),
			'svgIcon' => array(
				'type' => 'string',
				'default' => ''
			),
			'sectionPadding' => array(
				'type' => 'object',
				'default' => array(
					'desktop' => array(
						'top' => '0',
						'right' => '0',
						'bottom' => '0',
						'left' => '0',
						'unit' => 'px',
						'isLinked' => true
					),
					'tablet' => array(
						'top' => '70',
						'right' => '0',
						'bottom' => '70',
						'left' => '0',
						'unit' => 'px',
						'isLinked' => true
					),
					'mobile' => array(
						'top' => '50',
						'right' => '0',
						'bottom' => '50',
						'left' => '0',
						'unit' => 'px',
						'isLinked' => true
					)
				)
			),
			'sectionMargin' => array(
				'type' => 'object',
				'default' => array(
					'desktop' => array(
						'top' => 0,
						'right' => 0,
						'bottom' => 0,
						'left' => 0,
						'unit' => 'px',
						'isLinked' => true
					),
					'tablet' => array(
						'top' => 0,
						'right' => 0,
						'bottom' => 0,
						'left' => 0,
						'unit' => 'px',
						'isLinked' => true
					),
					'mobile' => array(
						'top' => 0,
						'right' => 0,
						'bottom' => 0,
						'left' => 0,
						'unit' => 'px',
						'isLinked' => true
					)
				)
			),
			'quoteTypography' => array(
				'type' => 'object',
				'default' => array(
					'desktop' => array(
						'fontFamily' => 'sans-serif',
						'fontSize' => '32px',
						'fontWeight' => '400',
						'lineHeight' => '1.2',
						'textTransform' => 'none'
					),
					'tablet' => array(
						'fontFamily' => 'sans-serif',
						'fontSize' => '28px',
						'fontWeight' => '400',
						'lineHeight' => '1.2',
						'textTransform' => 'none'
					),
					'mobile' => array(
						'fontFamily' => 'sans-serif',
						'fontSize' => '26px',
						'fontWeight' => '400',
						'lineHeight' => '1.2',
						'textTransform' => 'none'
					)
				)
			),
			'quoteColor' => array(
				'type' => 'string',
				'default' => '#626262'
			),
			'citeTypography' => array(
				'type' => 'object',
				'default' => array(
					'desktop' => array(
						'fontFamily' => 'sans-serif',
						'fontSize' => '18px',
						'fontWeight' => '400',
						'lineHeight' => '1.2',
						'textTransform' => 'none'
					),
					'tablet' => array(
						'fontFamily' => 'sans-serif',
						'fontSize' => '18px',
						'fontWeight' => '400',
						'lineHeight' => '1.2',
						'textTransform' => 'none'
					),
					'mobile' => array(
						'fontFamily' => 'sans-serif',
						'fontSize' => '18px',
						'fontWeight' => '400',
						'lineHeight' => '1.2',
						'textTransform' => 'none'
					)
				)
			),
			'citeColor' => array(
				'type' => 'string',
				'default' => '#626262'
			),
			'bgType' => array(
				'type' => 'string',
				'default' => 'gradient'
			),
			'bgColor' => array(
				'type' => 'string',
				'default' => ''
			),
			'bgGradient1' => array(
				'type' => 'string',
				'default' => ''
			),
			'bgGradient2' => array(
				'type' => 'string',
				'default' => ''
			),
			'bgGradientAngle' => array(
				'type' => 'number',
				'default' => 90
			),
			'quoteMargin' => array(
				'type' => 'object',
				'default' => array(
					'desktop' => array(
						'top' => 0,
						'right' => 0,
						'bottom' => 10,
						'left' => 0,
						'unit' => 'px',
						'isLinked' => false
					),
					'tablet' => array(
						'top' => 0,
						'right' => 0,
						'bottom' => 0,
						'left' => 0,
						'unit' => 'px',
						'isLinked' => true
					),
					'mobile' => array(
						'top' => 0,
						'right' => 0,
						'bottom' => 0,
						'left' => 0,
						'unit' => 'px',
						'isLinked' => true
					)
				)
			),
			'iconOffsetX' => array(
				'type' => 'number',
				'default' => -25
			),
			'iconOffsetY' => array(
				'type' => 'number',
				'default' => -10
			),
			'iconSize' => array(
				'type' => 'number',
				'default' => 40
			),
			'iconColor' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'textdomain' => 'quote-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-view.css',
		'render' => 'file:./render.php',
		'viewScript' => array(
			'file:./view.js',
			'react',
			'react-dom'
		)
	)
);
