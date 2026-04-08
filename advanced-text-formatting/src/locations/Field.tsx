import {useEffect, useState} from 'react';
import {FieldAppSDK} from '@contentful/app-sdk';
import {useSDK} from '@contentful/react-apps-toolkit';
import {FormControl, Select} from '@contentful/f36-components';

const FONT_FAMILY_OPTIONS = ['Inter', 'Open Sans', 'Serif'];
const JUSTIFICATION_OPTIONS = ['None', 'Left', 'Center', 'Right', 'Full'];
const FONT_WEIGHT_OPTIONS = ['100', '200', '300', '400', '500', '600', '700', '800', '900'];
const FONT_SIZE_OPTIONS = ['X-Small', 'Small', 'Medium', 'Large', 'X-Large'];
const COLOR_OPTIONS = ['Black', 'Dark Purple', 'Grey', 'Light Grey', 'White', 'Green', 'Light Green', 'Red'];

interface StylingOptions {
    fontFamily: string;
    justification: string;
    fontWeight: string;
    fontSize: string;
    color: string;
}

const DEFAULT_VALUES: StylingOptions = {
    fontFamily: 'Inter',
    justification: 'None',
    fontWeight: '400',
    fontSize: 'Medium',
    color: 'White',
};

const Field = () => {
    const sdk = useSDK<FieldAppSDK>();
    const [values, setValues] = useState<StylingOptions>(
        sdk.field.getValue() ?? DEFAULT_VALUES
    );

    useEffect(() => {
        sdk.window.startAutoResizer();
    }, [sdk.window]);

    const handleChange = (key: keyof StylingOptions, value: string) => {
        const updated = {...values, [key]: value};
        setValues(updated);
        sdk.field.setValue(updated);
    };

    return (
        <>
            <div style={{display: 'flex', gap: '16px'}}>
                <FormControl style={{flex: 1, marginBottom: 0}}>
                    <FormControl.Label>Font Family</FormControl.Label>
                    <Select value={values.fontFamily} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleChange('fontFamily', e.target.value)}>
                        {FONT_FAMILY_OPTIONS.map(o => <Select.Option key={o} value={o}>{o}</Select.Option>)}
                    </Select>
                </FormControl>

                <FormControl style={{flex: 1, marginBottom: 0}}>
                    <FormControl.Label>Font Weight</FormControl.Label>
                    <Select value={values.fontWeight} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleChange('fontWeight', e.target.value)}>
                        {FONT_WEIGHT_OPTIONS.map(o => <Select.Option key={o} value={o}>{o}</Select.Option>)}
                    </Select>
                </FormControl>

                <FormControl style={{flex: 1, marginBottom: 0}}>
                    <FormControl.Label>Font Size</FormControl.Label>
                    <Select value={values.fontSize} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleChange('fontSize', e.target.value)}>
                        {FONT_SIZE_OPTIONS.map(o => <Select.Option key={o} value={o}>{o}</Select.Option>)}
                    </Select>
                </FormControl>

                <FormControl style={{flex: 1, marginBottom: 0}}>
                    <FormControl.Label>Justification</FormControl.Label>
                    <Select value={values.justification} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleChange('justification', e.target.value)}>
                        {JUSTIFICATION_OPTIONS.map(o => <Select.Option key={o} value={o}>{o}</Select.Option>)}
                    </Select>
                </FormControl>

                <FormControl style={{flex: 1, marginBottom: 0}}>
                    <FormControl.Label>Color</FormControl.Label>
                    <Select value={values.color} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleChange('color', e.target.value)}>
                        {COLOR_OPTIONS.map(o => <Select.Option key={o} value={o}>{o}</Select.Option>)}
                    </Select>
                </FormControl>
            </div>
            <div style={{height: "2px"}}></div>
        </>
    );
};

export default Field;