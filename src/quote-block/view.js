// @ts-ignore
import { createRoot } from 'react-dom/client';

import './style.scss';
import BlockMain from './Components/Frontend/BlockMain';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll('.wp-block-create-block-quote-block');
    
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<BlockMain attributes={attributes} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});