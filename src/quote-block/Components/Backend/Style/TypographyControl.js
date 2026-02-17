import { __ } from '@wordpress/i18n';
import {
	Button,
	Modal,
	SelectControl,
	RangeControl,
	PanelRow,
	Flex,
	FlexItem,
} from '@wordpress/components';
import { useState } from '@wordpress/element';
import DeviceSwitcher from '../Helper/DeviceSwitcher';

export const TypographyControl = ({
	label = __('Typography', 'quote-block'),
	value = {},
	onChange,
}) => {
	const [isOpen, setOpen] = useState(false);
	const [device, setDevice] = useState('desktop');

	// Ensure safe defaults
	const deviceValue = value?.[device] || {
		fontFamily: 'sans-serif',
		fontSize: '14px',
		fontWeight: '400',
		lineHeight: '1.5',
		textTransform: 'none',
	};

	const updateDeviceValue = (key, val) => {
		onChange({
			...value,
			[device]: {
				...deviceValue,
				[key]: val,
			},
		});
	};

	const resetTypography = () => {
		const base = {
			fontFamily: 'sans-serif',
			fontSize: '14px',
			fontWeight: '400',
			lineHeight: '1.5',
			textTransform: 'none',
		};

		onChange({
			desktop: { ...base },
			tablet: { ...base },
			mobile: { ...base },
		});
	};

	return (
		<div className="typography-control-wrapper">
			<div className="typography-btn-control">
				<p>{label}</p>

				<DeviceSwitcher
					device={device}
					onChange={setDevice}
					syncPreview
				/>

				<Button
					variant="secondary"
					icon="admin-customizer"
					onClick={() => setOpen(true)}
				/>
			</div>

			{isOpen && (
				<Modal
					title={label}
					onRequestClose={() => setOpen(false)}
					className="typography-modal"
				>
					<PanelRow>
						<SelectControl
							label={__('Font Family', 'quote-block')}
							value={deviceValue.fontFamily}
							options={[
								{ label: __('Default', 'quote-block'), value: 'sans-serif' },
								{ label: 'Roboto', value: 'Roboto' },
								{ label: 'Open Sans', value: 'Open Sans' },
								{ label: 'Poppins', value: 'Poppins' },
								{ label: 'Lato', value: 'Lato' },
							]}
							onChange={(val) =>
								updateDeviceValue('fontFamily', val)
							}
						/>
					</PanelRow>

					<PanelRow>
						<RangeControl
							label={`${__('Font Size', 'quote-block')} (${device})`}
							value={parseInt(deviceValue.fontSize)}
							onChange={(val) =>
								updateDeviceValue('fontSize', `${val}px`)
							}
							min={8}
							max={100}
						/>
					</PanelRow>

					<PanelRow>
						<SelectControl
							label={__('Font Weight', 'quote-block')}
							value={deviceValue.fontWeight}
							options={[
								{ label: __('Default', 'quote-block'), value: '400' },
								{ label: __('Medium', 'quote-block'), value: '500' },
								{ label: __('Bold', 'quote-block'), value: '700' },
							]}
							onChange={(val) =>
								updateDeviceValue('fontWeight', val)
							}
						/>
					</PanelRow>

					<PanelRow>
						<SelectControl
							label={__('Text Transform', 'quote-block')}
							value={deviceValue.textTransform}
							options={[
								{ label: __('None', 'quote-block'), value: 'none' },
								{ label: __('Uppercase', 'quote-block'), value: 'uppercase' },
								{ label: __('Lowercase', 'quote-block'), value: 'lowercase' },
								{ label: __('Capitalize', 'quote-block'), value: 'capitalize' },
							]}
							onChange={(val) =>
								updateDeviceValue('textTransform', val)
							}
						/>
					</PanelRow>

					<PanelRow>
						<RangeControl
							label={`${__('Line Height', 'quote-block')} (${device})`}
							value={parseFloat(deviceValue.lineHeight)}
							onChange={(val) =>
								updateDeviceValue('lineHeight', val.toString())
							}
							min={0.8}
							max={3}
							step={0.1}
						/>
					</PanelRow>

					<Flex justify="space-between" style={{ marginTop: 20 }}>
						<Button
							variant="secondary"
							icon="image-rotate"
							onClick={resetTypography}
						/>
						<Button
							variant="primary"
							onClick={() => setOpen(false)}
						>
							{__('Apply & Close', 'quote-block')}
						</Button>
					</Flex>
				</Modal>
			)}
		</div>
	);
};
