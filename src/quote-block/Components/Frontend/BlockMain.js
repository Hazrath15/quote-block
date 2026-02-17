import { RichText } from "@wordpress/block-editor";
import Style from "../../Style";

const BlockMain = ({ attributes }) => {
    const { quote, cite } = attributes;
    const iconType = attributes.iconType || 'remix';
	const remixIcon = attributes.remixIcon || 'ri-star-fill';
    return (
        <>
            <Style attributes={attributes} />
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
                <RichText.Content tagName="blockquote" value={quote} className="blockquote" />
                <RichText.Content tagName="cite" value={cite} className="blockquote-cite" />
            </div>
        </>
    )
}
export default BlockMain;
