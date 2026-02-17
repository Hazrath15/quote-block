import { __ } from '@wordpress/i18n';

import { RichText, useBlockProps } from '@wordpress/block-editor';
import './editor.scss';
import Settings from './Components/Backend/Settings';
import Toolbar from './Components/Backend/Helper/Toolbar';
import Style from './Style';


export default function Edit({ attributes, setAttributes }) {
	const { quote, cite } = attributes;
	const iconType = attributes.iconType || 'remix';
	const remixIcon = attributes.remixIcon || 'ri-double-quotes-l';

	return (
		<>
			<Settings attributes={attributes} setAttributes={setAttributes} />
			<Style attributes={attributes} />
			<div {...useBlockProps()}>
				<Toolbar attributes={attributes} setAttributes={setAttributes} />
				<div className="block-quote-wrapper">
					{iconType === 'remix' && remixIcon && (
						<span className='custom-icon'>
							<i className={remixIcon}></i>
						</span>
					)}

					{iconType === 'svg' && attributes.svgIcon && (
						<span
							className="custom-icon"
							dangerouslySetInnerHTML={{
								__html: attributes.svgIcon,
							}}
						/>
					)}

					<RichText
						tagName="blockquote"
						value={quote}
						className="blockquote"
						onChange={(val) => setAttributes({ quote: val })}
						placeholder="Quote..."
						allowedFormats={[]}
					/>
					<RichText
						tagName="cite"
						value={cite}
						className="blockquote-cite"
						onChange={(val) => setAttributes({ cite: val })}
						placeholder="Cite..."
						allowedFormats={[]}
					/>
				</div>
			</div>
		</>
	);
}
