import { useEffect, useState } from 'react';
import { FieldAppSDK } from '@contentful/app-sdk';
import { useSDK } from '@contentful/react-apps-toolkit';
import { FormControl, Select, Note } from '@contentful/f36-components';

const IMAGE_SIZE_OPTIONS = ['Original', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%'];
const IMAGE_ALIGNMENT_OPTIONS = ['None', 'Left', 'Center', 'Right'];
const TEXT_WRAP_OPTIONS = ['None', 'Left', 'Right'];
const ASPECT_RATIO_OPTIONS = ['Original', 'Square - 1:1', 'Standard - 4:3', 'Portrait - 3:4', 'Classic - 3:2', 'Classic Portrait - 2:3', 'Wide - 16:9', 'Tall - 9:16'];

interface ImageOptions {
  imageSize: string;
  imageAlignment: string;
  textWrap: string;
  aspectRatio: string;
}

const DEFAULT_VALUES: ImageOptions = {
  imageSize: 'Original',
  imageAlignment: 'None',
  textWrap: 'None',
  aspectRatio: 'Original',
};

const Field = () => {
  const sdk = useSDK<FieldAppSDK>();
  const [values, setValues] = useState<ImageOptions>(
      sdk.field.getValue() ?? DEFAULT_VALUES
  );

  useEffect(() => {
    sdk.window.startAutoResizer();
  }, [sdk.window]);

  const save = (updated: ImageOptions) => {
    setValues(updated);
    sdk.field.setValue(updated);
  };

  const handleAlignmentChange = (value: string) => {
    // If alignment changes and text wrap is active, reset text wrap
    const textWrap = values.textWrap !== 'None' ? 'None' : values.textWrap;
    save({ ...values, imageAlignment: value, textWrap });
  };

  const handleTextWrapChange = (value: string) => {
    // Force image alignment to opposite side of wrap
    let imageAlignment = values.imageAlignment;
    if (value === 'Left') imageAlignment = 'Right';
    if (value === 'Right') imageAlignment = 'Left';
    if (value === 'None') imageAlignment = values.imageAlignment;
    save({ ...values, textWrap: value, imageAlignment });
  };

  const handleChange = (key: keyof ImageOptions, value: string) => {
    save({ ...values, [key]: value });
  };

  const showWrapNote = values.textWrap !== 'None';

  return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <FormControl style={{ flex: 1, marginBottom: 0 }}>
            <FormControl.Label>Image Size</FormControl.Label>
            <Select value={values.imageSize} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleChange('imageSize', e.target.value)}>
              {IMAGE_SIZE_OPTIONS.map(o => <Select.Option key={o} value={o}>{o}</Select.Option>)}
            </Select>
          </FormControl>

          <FormControl style={{ flex: 1, marginBottom: 0 }}>
            <FormControl.Label>Image Alignment</FormControl.Label>
            <Select value={values.imageAlignment} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleAlignmentChange(e.target.value)}>
              {IMAGE_ALIGNMENT_OPTIONS.map(o => <Select.Option key={o} value={o}>{o}</Select.Option>)}
            </Select>
          </FormControl>

          <FormControl style={{ flex: 1, marginBottom: 0 }}>
            <FormControl.Label>Text Wrap</FormControl.Label>
            <Select value={values.textWrap} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleTextWrapChange(e.target.value)}>
              {TEXT_WRAP_OPTIONS.map(o => <Select.Option key={o} value={o}>{o}</Select.Option>)}
            </Select>
          </FormControl>

          <FormControl style={{ flex: 1, marginBottom: 0 }}>
            <FormControl.Label>Aspect Ratio</FormControl.Label>
            <Select value={values.aspectRatio} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleChange('aspectRatio', e.target.value)}>
              {ASPECT_RATIO_OPTIONS.map(o => <Select.Option key={o} value={o}>{o}</Select.Option>)}
            </Select>
          </FormControl>
        </div>

        {showWrapNote && (
            <Note variant="neutral">
              Text wrap <strong>{values.textWrap}</strong> is active — image alignment has been set to <strong>{values.imageAlignment}</strong> automatically.
            </Note>
        )}
      </div>
  );
};

export default Field;