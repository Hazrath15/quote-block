import { __ } from '@wordpress/i18n';
import { ColorPalette, SelectControl, GradientPicker, RangeControl } from '@wordpress/components';
import ColorControl from './ColorControl';

const BackgroundColorControl = ({ attributes, setAttributes }) => {
    const { bgType, bgColor, bgGradient1, bgGradient2, bgGradientAngle } = attributes;
    
    const updateBgType = (newType) => {
        setAttributes({ bgType: newType });
    };

    return (
        <>
            <SelectControl
                label={__('Background Type', 'quote-block')}
                value={bgType}
                options={[
                    { label: __('Solid Color', 'quote-block'), value: 'color' },
                    { label: __('Gradient', 'quote-block'), value: 'gradient' },
                ]}
                onChange={updateBgType}
            />

            {bgType === 'color' && (
                <>
                    <strong>{__('Background Color', 'quote-block')}</strong>
                    <ColorControl
                        label={__('Choose Color', 'quote-block')}
                        value={bgColor}
                        onChange={(color) => setAttributes({ bgColor: color })}
                        defaultColor=""
                        className="color-picker-control"
                    />
                </>
            )}

            {bgType === 'gradient' && (
                <>
                    <strong>{__('Choose Gradient Background', 'quote-block')}</strong>
                    <ColorControl
                        label={__('Color 1', 'quote-block')}
                        value={bgGradient1}
                        onChange={(color) => setAttributes({ bgGradient1: color })}
                        defaultColor=""
                        className="color-picker-control"
                    />

                    <ColorControl
                        label={__('Color 2', 'quote-block')}
                        value={bgGradient2}
                        onChange={(color) => setAttributes({ bgGradient2: color })}
                        defaultColor=""
                        className="color-picker-control"
                    />

                    <RangeControl
                        label={__('Gradient Angle', 'quote-block')}
                        value={bgGradientAngle}
                        onChange={(value) => setAttributes({ bgGradientAngle: value })}
                        min={0}
                        max={360}
                    />

                </>
            )}
        </>
    );
}
export default BackgroundColorControl;
