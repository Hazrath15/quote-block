import { __ } from '@wordpress/i18n';
import { InspectorControls } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import Repeater from "./General/Repeater";
import ColorControl from "./Style/ColorControl";
import { TypographyControl } from "./Style/TypographyControl";
import DimensionControl from "./Helper/DimensionControl";
import BackgroundColorControl from "./Style/BackgroundColorControl";
import { RangeControl } from '@wordpress/components';
import IconSelector from './General/IconSelector';

const Settings = ({ attributes, setAttributes, selectedBarIndex, setSelectedBarIndex, selectedBar, height }) => {
    const { quoteColor, citeColor, iconType, iconColor, remixIcon, svgIcon, quoteTypography, citeTypography, sectionPadding, sectionMargin, quoteMargin } = attributes;

    return (
        <>
            <InspectorControls>
                {/* <Repeater attributes={attributes} setAttributes={setAttributes} selectedBarIndex={selectedBarIndex} setSelectedBarIndex={setSelectedBarIndex} selectedBar={selectedBar} /> */}
                <PanelBody title="Icon" initialOpen={true}>
                    <IconSelector
                        label={__('Icon Type', 'quote-block')}
                        iconType={iconType}
                        remixIcon={remixIcon}
                        svgIcon={svgIcon}
                        onChange={(values) =>
                            setAttributes(values)
                        }
                    />
                    <RangeControl
                        label="Horizontal Position (X)"
                        value={attributes.iconOffsetX}
                        onChange={(value) => setAttributes({ iconOffsetX: value })}
                        min={-100}
                        max={100}
                    />

                    <RangeControl
                        label="Vertical Position (Y)"
                        value={attributes.iconOffsetY}
                        onChange={(value) => setAttributes({ iconOffsetY: value })}
                        min={-100}
                        max={100}
                    />
                    <RangeControl
                        label="Icon Size"
                        value={attributes.iconSize}
                        onChange={(value) => setAttributes({ iconSize: value })}
                        min={10}
                        max={100}
                    />
                </PanelBody>

            </InspectorControls>
            <InspectorControls group="styles">
                <PanelBody title="Layout Style" initialOpen={true}>
                    <BackgroundColorControl attributes={attributes} setAttributes={setAttributes} />
                    <DimensionControl
                        label={__('Section Padding', 'quote-block')}
                        value={sectionPadding}
                        onChange={(val) => setAttributes({ sectionPadding: val })}
                    />
                    <DimensionControl
                        label={__('Section Margin', 'quote-block')}
                        value={sectionMargin}
                        onChange={(val) => setAttributes({ sectionMargin: val })}
                    />
                </PanelBody>
                <PanelBody title="Quote Style" initialOpen={false}>
                    <ColorControl label="Quote Color" value={quoteColor} onChange={(color) => setAttributes({ ...attributes, quoteColor: color })} />
                    <TypographyControl
                        label={__('Quote Typography', 'quote-block')}
                        value={quoteTypography}
                        onChange={(val) => setAttributes({ quoteTypography: val })}
                    />
                    <ColorControl label="Icon Color" value={iconColor} onChange={(color) => setAttributes({ ...attributes, iconColor: color })} />
                    <DimensionControl
                        label={__('Quote Margin', 'quote-block')}
                        value={quoteMargin}
                        onChange={(val) => setAttributes({ quoteMargin: val })}
                    />
                </PanelBody>
                <PanelBody title="Cite Style" initialOpen={false}>
                    <ColorControl label="Cite Color" value={citeColor} onChange={(color) => setAttributes({ ...attributes, citeColor: color })} />
                    <TypographyControl
                        label={__('Cite Typography', 'quote-block')}
                        value={citeTypography}
                        onChange={(val) => setAttributes({ citeTypography: val })}
                    />
                </PanelBody>
            </InspectorControls>
        </>
    )
}

export default Settings;