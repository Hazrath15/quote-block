/**
 * Style.js
 * -------------------------------------------------
 * Generates <style> tag with:
 *   • Heading, Description, Button: typography, colour, padding, margin (responsive)
 *   • Section background (solid colour OR gradient)
 *   • Section padding & margin (responsive)
 */
import { __ } from '@wordpress/i18n';

const Style = ({ attributes }) => {
    const { citeColor, citeTypography, sectionPadding, sectionMargin, bgType, bgColor, bgGradient1, bgGradient2, bgGradientAngle, quoteTypography, quoteColor, quoteMargin } = attributes;

    /* ------------------------------------------------------------------
       HELPER: value + unit → CSS string (e.g. 20 → "20px")
       ------------------------------------------------------------------ */
    const formatSide = (val, unit = 'px') => {
        if (val === undefined || val === null || val === '') return `0${unit}`;
        const v = String(val).trim();
        return /\d\s*(px|%|em|rem|vh|vw)$/.test(v) ? v : `${v}${unit}`;
    };

    /* ------------------------------------------------------------------
       HELPER: responsive padding / margin strings (supports isLinked)
       ------------------------------------------------------------------ */
    const getResponsive = (obj) => {
        const desktop = obj?.desktop || {};
        const tablet = obj?.tablet || {};
        const mobile = obj?.mobile || {};

        const unitD = desktop.unit || 'px';
        const unitT = tablet.unit || unitD;
        const unitM = mobile.unit || unitT;

        const fmt = (side, u) => formatSide(side, u);

        // ---- Desktop -------------------------------------------------
        const dTop = fmt(desktop.top, unitD);
        const d = desktop.isLinked
            ? Array(4).fill(dTop).join(' ')
            : [fmt(desktop.top, unitD), fmt(desktop.right, unitD), fmt(desktop.bottom, unitD), fmt(desktop.left, unitD)].join(' ');

        // ---- Tablet --------------------------------------------------
        const tTop = fmt(tablet.top, unitT);
        const t = tablet.isLinked
            ? Array(4).fill(tTop).join(' ')
            : [fmt(tablet.top, unitT), fmt(tablet.right, unitT), fmt(tablet.bottom, unitT), fmt(tablet.left, unitT)].join(' ');

        // ---- Mobile --------------------------------------------------
        const mTop = fmt(mobile.top, unitM);
        const m = mobile.isLinked
            ? Array(4).fill(mTop).join(' ')
            : [fmt(mobile.top, unitM), fmt(mobile.right, unitM), fmt(mobile.bottom, unitM), fmt(mobile.left, unitM)].join(' ');

        return {
            desktop: d,
            tablet: t,
            mobile: m,
        };
    };

    /* ------------------------------------------------------------------
       Padding / Margin for every element
       ------------------------------------------------------------------ */
    // const subHeadingPad = getResponsive(subHeadingPadding);
    // const subHeadingMar = getResponsive(subHeadingMargin);
    // const headingPad = getResponsive(headingPadding);
    // const headingMar = getResponsive(headingMargin);
    // const descPad = getResponsive(descriptionPadding);
    // const descMar = getResponsive(descriptionMargin);
    // const buttonPad = getResponsive(buttonPadding);
    // const buttonMar = getResponsive(buttonMargin);
    const quoteMar = getResponsive(quoteMargin);
    const sectionPad = getResponsive(sectionPadding);
    const sectionMar = getResponsive(sectionMargin);

    /* ------------------------------------------------------------------
       BACKGROUND: solid colour or 2-colour gradient
       ------------------------------------------------------------------ */
    const backgroundCSS = (() => {
        if (bgType === 'gradient' && bgGradient1) {
            const stops = [`${bgGradient1} 0%`];
            stops.push(bgGradient2 ? `${bgGradient2} 100%` : `${bgGradient1}00 100%`);

            const angle = bgGradientAngle ?? 90;
            const map = { 0: 'to right', 90: 'to bottom', 180: 'to left', 270: 'to top' };
            const direction = map[angle] || `${angle}deg`;

            return `linear-gradient(${direction}, ${stops.join(', ')})`;
        }
        return bgColor;
    })();

    /* ------------------------------------------------------------------
       TYPOGRAPHY helper
       ------------------------------------------------------------------ */
    const typo = (family, weight, transform, size, lh) => `
		${family ? `font-family: ${family};` : ''}
		${weight ? `font-weight: ${weight};` : ''}
		${transform ? `text-transform: ${transform};` : ''}
		font-size: ${size || '14px'};
		line-height: ${lh || 1.4};
	`;

    /* ------------------------------------------------------------------
       RENDER <style>
       ------------------------------------------------------------------ */
    return (
        <style>
            {`
				/* -------------------------------------------------
				   DESKTOP
				   ------------------------------------------------- */
                   .wp-block-create-block-quote-block {
                        padding: ${sectionPad.desktop};
                        margin: ${sectionMar.desktop};
                        background: ${backgroundCSS};
                   }
                   .wp-block-create-block-quote-block blockquote {
                    ${typo(quoteTypography.desktop.fontFamily, quoteTypography.desktop.fontWeight, quoteTypography.desktop.textTransform, quoteTypography.desktop.fontSize, quoteTypography.desktop.lineHeight)}
                    color: ${quoteColor};
                    margin: ${quoteMar.desktop};
                   }
                   .wp-block-create-block-quote-block cite {
                    ${typo(citeTypography.desktop.fontFamily, citeTypography.desktop.fontWeight, citeTypography.desktop.textTransform, citeTypography.desktop.fontSize, citeTypography.desktop.lineHeight)}
                    color: ${citeColor};
                   }
                    .wp-block-create-block-quote-block .block-quote-wrapper .custom-icon {
                        position: absolute;
                        top: ${attributes.iconOffsetY}px;
                        left: ${attributes.iconOffsetX}px;
                    }
                    .wp-block-create-block-quote-block .block-quote-wrapper .custom-icon svg {
                        width: ${attributes.iconSize}px;
                        height: ${attributes.iconSize}px;
                        fill: ${attributes.iconColor};
                    }
                        .wp-block-create-block-quote-block .block-quote-wrapper .custom-icon i {
                        font-size: ${attributes.iconSize}px;
                        color: ${attributes.iconColor};
                    }
				/* -------------------------------------------------
				   TABLET (≤1024px)
				   ------------------------------------------------- */
				@media (max-width: 1024px) {
                    .wp-block-create-block-quote-block {
                        padding: ${sectionPad.tablet};
                        margin: ${sectionMar.tablet};
                   }
                    .wp-block-create-block-quote-block blockquote {
                    ${typo(quoteTypography.tablet.fontFamily, quoteTypography.tablet.fontWeight, quoteTypography.tablet.textTransform, quoteTypography.tablet.fontSize, quoteTypography.tablet.lineHeight)}
                    margin: ${quoteMar.tablet};
                   }
                   .wp-block-create-block-quote-block cite {
                    ${typo(citeTypography.tablet.fontFamily, citeTypography.tablet.fontWeight, citeTypography.tablet.textTransform, citeTypography.tablet.fontSize, citeTypography.tablet.lineHeight)}
                   }
				}

				/* -------------------------------------------------
				   MOBILE (≤767px)
				   ------------------------------------------------- */
				@media (max-width: 767px) {
                    .wp-block-create-block-quote-block {
                        padding: ${sectionPad.mobile};
                        margin: ${sectionMar.mobile};
                    }
                    .wp-block-create-block-quote-block blockquote {
                    ${typo(quoteTypography.mobile.fontFamily, quoteTypography.mobile.fontWeight, quoteTypography.mobile.textTransform, quoteTypography.mobile.fontSize, quoteTypography.mobile.lineHeight)}
                    margin: ${quoteMar.mobile};
                   }
                   .wp-block-create-block-quote-block cite {
                    ${typo(citeTypography.mobile.fontFamily, citeTypography.mobile.fontWeight, citeTypography.mobile.textTransform, citeTypography.mobile.fontSize, citeTypography.mobile.lineHeight)}
                   }
				}
			`}
        </style>
    );
};

export default Style;