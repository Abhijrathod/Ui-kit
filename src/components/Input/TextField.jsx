import React, { useState } from 'react';
import { colors } from '../../theme/colors';

export const TextField = ({
    label = '',
    placeholder = '',
    value = '',
    onChange,
    error = false,
    errorMessage = '',
    disabled = false,
    type = 'text',
    required = false,
}) => {
    const [focused, setFocused] = useState(false);

    return (
        <div style={{ width: '100%' }}>
            {label && (
                <label
                    style={{
                        display: 'block',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: colors.text,
                        marginBottom: '6px',
                    }}
                >
                    {label}
                    {required && <span style={{ color: colors.critical }}>*</span>}
                </label>
            )}
            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                style={{
                    width: '100%',
                    padding: '10px 12px',
                    fontSize: '14px',
                    borderRadius: '6px',
                    border: `1px solid ${error ? colors.critical : focused ? colors.info : colors.border
                        }`,
                    backgroundColor: disabled ? colors.border : colors.surface,
                    color: colors.text,
                    boxSizing: 'border-box',
                    transition: 'all 0.2s ease',
                }}
            />
            {error && errorMessage && (
                <div style={{ fontSize: '12px', color: colors.critical, marginTop: '4px' }}>
                    {errorMessage}
                </div>
            )}
        </div>
    );
};
