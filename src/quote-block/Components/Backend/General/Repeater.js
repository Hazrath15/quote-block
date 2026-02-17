import { __ } from '@wordpress/i18n';
import { PanelBody, RangeControl, Button, TextControl } from '@wordpress/components';
import { useState } from '@wordpress/element';
import { dragHandle, copy, trash } from '@wordpress/icons';

const Repeater = ({ attributes, setAttributes, selectedBarIndex, setSelectedBarIndex, selectedBar }) => {
    const { progressBars } = attributes;
    const [draggedIndex, setDraggedIndex] = useState(null);

    const addProgressBar = () => {
        const newBar = {
            id: Date.now().toString(),
            label: `Progress Bar ${progressBars.length + 1}`,
            progress: 50
        };
        setAttributes({ progressBars: [...progressBars, newBar] });
        setSelectedBarIndex(progressBars.length);
    };

    const removeProgressBar = (index) => {
        if (progressBars.length === 1) {
            return;
        }
        const newBars = progressBars.filter((_, i) => i !== index);
        setAttributes({ progressBars: newBars });
        if (selectedBarIndex >= newBars.length) {
            setSelectedBarIndex(newBars.length - 1);
        }
    };

    const duplicateProgressBar = (index) => {
        const barToDuplicate = progressBars[index];
        const newBar = {
            ...barToDuplicate,
            id: Date.now().toString(),
            label: `${barToDuplicate.label} (Copy)`
        };
        const newBars = [...progressBars];
        newBars.splice(index + 1, 0, newBar);
        setAttributes({ progressBars: newBars });
        setSelectedBarIndex(index + 1);
    };

    const updateProgressBar = (index, key, value) => {
        const newBars = [...progressBars];
        newBars[index] = { ...newBars[index], [key]: value };
        setAttributes({ progressBars: newBars });
    };

    const handleDragStart = (e, index) => {
        setDraggedIndex(index);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', e.currentTarget);
    };

    const handleDragOver = (e, index) => {
        e.preventDefault();
        if (draggedIndex === null || draggedIndex === index) {
            return;
        }

        const newBars = [...progressBars];
        const draggedItem = newBars[draggedIndex];
        newBars.splice(draggedIndex, 1);
        newBars.splice(index, 0, draggedItem);

        setAttributes({ progressBars: newBars });
        setDraggedIndex(index);
        setSelectedBarIndex(index);
    };

    const handleDragEnd = () => {
        setDraggedIndex(null);
    };

    return (
        <>
            <PanelBody title={__('Progress Bars', 'telex-progress-bar')}>
                <div className="progress-bar-repeater">
                    {progressBars.map((bar, index) => (
                        <div
                            key={bar.id}
                            className={`progress-bar-repeater-item ${selectedBarIndex === index ? 'is-selected' : ''} ${draggedIndex === index ? 'is-dragging' : ''}`}
                            onClick={() => setSelectedBarIndex(index)}
                            draggable
                            onDragStart={(e) => handleDragStart(e, index)}
                            onDragOver={(e) => handleDragOver(e, index)}
                            onDragEnd={handleDragEnd}
                        >
                            <div className="progress-bar-repeater-header">
                                <Button
                                    icon={dragHandle}
                                    className="progress-bar-drag-handle"
                                    label={__('Reorder', 'telex-progress-bar')}
                                    onMouseDown={(e) => e.stopPropagation()}
                                />
                                <span className="progress-bar-repeater-title">{bar.label}</span>
                                <div className="progress-bar-repeater-actions">
                                    <Button
                                        icon={copy}
                                        className="progress-bar-action-button"
                                        label={__('Duplicate', 'telex-progress-bar')}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            duplicateProgressBar(index);
                                        }}
                                    />
                                    <Button
                                        icon={trash}
                                        className="progress-bar-action-button"
                                        label={__('Remove', 'telex-progress-bar')}
                                        isDestructive
                                        disabled={progressBars.length === 1}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeProgressBar(index);
                                        }}
                                    />
                                </div>
                            </div>
                            {selectedBarIndex === index && (
                                <div className="progress-bar-repeater-content">
                                    <TextControl
                                        label={__('Title', 'telex-progress-bar')}
                                        value={bar.label}
                                        onChange={(value) => updateProgressBar(index, 'label', value)}
                                    />
                                    <RangeControl
                                        label={__('Progress (%)', 'telex-progress-bar')}
                                        value={bar.progress}
                                        onChange={(value) => updateProgressBar(index, 'progress', value)}
                                        min={0}
                                        max={100}
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                <Button
                    isPrimary
                    onClick={addProgressBar}
                    className="progress-bar-add-button"
                >
                    {__('+ Add New Progress Bar', 'telex-progress-bar')}
                </Button>
            </PanelBody>
        </>
    )
}
export default Repeater;