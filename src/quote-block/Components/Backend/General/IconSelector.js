import { Button, Modal, TextControl, TextareaControl, SelectControl, Tooltip, PanelBody } from '@wordpress/components';
import { useState, useMemo, useEffect } from '@wordpress/element';
import { REMIX_ICONS } from '../../../Ulits/data';

const IconSelector = ({
	iconType = 'remix',
	remixIcon,
	svgIcon,
	onChange,
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const [search, setSearch] = useState('');

	/* Auto-fix missing iconType (legacy blocks) */
	useEffect(() => {
		if (!iconType) {
			onChange({ iconType: 'remix' });
		}
	}, []);

	const filteredIcons = useMemo(() => {
		return REMIX_ICONS.filter((icon) =>
			icon.toLowerCase().includes(search.toLowerCase())
		);
	}, [search]);

	const openModal = () => {
		setSearch('');
		setIsOpen(true);
	};

	return (
		<div className="component-icon-control">

			{/* Inline styles (editor-only) */}
			<style>
				{`
					.component-icon-control {
						display: flex;
						flex-direction: column;
					}
					.component-icon-selector-trigger {
						display: flex;
						align-items: center;
						gap: 8px;
					}
					.component-icon-selector-trigger i {
						font-size: 18px;
					}
                    .component-icon-selector-trigger .components-base-control {
                        margin-bottom: 0px;
                    }
					.component-icon-grid {
						display: grid;
						grid-template-columns: repeat(auto-fill, minmax(44px, 1fr));
						gap: 8px;
						max-height: 420px;
						overflow-y: auto;
					}
					.component-icon-btn {
						height: 44px;
						display: flex;
						align-items: center;
						justify-content: center;
						border: 1px solid #ddd;
						background: #fff;
					}
					.component-icon-btn.is-active {
						border-color: var(--wp-admin-theme-color);
						background: rgba(0, 124, 186, 0.08);
					}
					`}
			</style>

			{/* Icon Type */}
			<SelectControl
				label="Icon Type"
				value={iconType}
				options={[
					{ label: 'Remix Icon', value: 'remix' },
					{ label: 'Custom SVG', value: 'svg' },
				]}
				onChange={(value) =>
					onChange({ iconType: value })
				}
			/>

			{/* Remix Icon Picker */}
			{iconType === 'remix' && (
				<>
					<div className="component-icon-selector-trigger">
						<Button variant="secondary" onClick={openModal}>
							{remixIcon ? (
								<>
									<i className={remixIcon}></i>
									<span>Change Icon</span>
								</>
							) : (
								<>
									<i className="ri-image-line"></i>
									<span>Choose Icon</span>
								</>
							)}
						</Button>

						{remixIcon && (
							<Tooltip text="Remove icon">
								<Button
									isDestructive
									variant="tertiary"
									onClick={() => onChange({ remixIcon: '' })}
								>
									×
								</Button>
							</Tooltip>
						)}
					</div>

					{isOpen && (
						<Modal
							title="Select a Remix Icon"
							onRequestClose={() => setIsOpen(false)}
							className="component-icon-modal"
						>
							<TextControl
								placeholder="Search icons…"
								value={search}
								onChange={setSearch}
								autoFocus
							/>

							<div className="component-icon-grid">
								{filteredIcons.map((icon) => (
									<Button
										key={icon}
										className={`component-icon-btn ${remixIcon === icon ? 'is-active' : ''
											}`}
										onClick={() => {
											onChange({ remixIcon: icon });
											setIsOpen(false);
										}}
									>
										<i className={icon}></i>
									</Button>
								))}
							</div>
						</Modal>
					)}
				</>
			)}

			{/* SVG Input */}
			{iconType === 'svg' && (
				<TextareaControl
					label="SVG Markup"
					help="Paste SVG code only (no scripts)"
					value={svgIcon}
					onChange={(value) =>
						onChange({ svgIcon: value })
					}
				/>
			)}
		</div>
	);
};

export default IconSelector;
