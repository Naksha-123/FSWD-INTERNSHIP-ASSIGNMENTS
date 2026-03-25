// ============================================
// SIGNUP FORM WITH VALIDATIONS
// Email validation, Password strength, Real-time feedback
// ============================================

import React, { useState, useEffect, useCallback, useMemo } from 'react';

// ============================================
// STYLES
// ============================================
const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '20px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    formCard: {
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        width: '100%',
        maxWidth: '500px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        animation: 'slideUp 0.5s ease'
    },
    header: {
        textAlign: 'center',
        marginBottom: '30px'
    },
    title: {
        fontSize: '2em',
        color: '#333',
        marginBottom: '10px',
        fontWeight: 'bold'
    },
    subtitle: {
        color: '#666',
        fontSize: '0.95em'
    },
    formGroup: {
        marginBottom: '20px',
        position: 'relative'
    },
    label: {
        display: 'block',
        marginBottom: '8px',
        color: '#555',
        fontWeight: '500',
        fontSize: '0.95em'
    },
    input: {
        width: '100%',
        padding: '12px 15px',
        border: '2px solid #e0e0e0',
        borderRadius: '10px',
        fontSize: '16px',
        transition: 'all 0.3s',
        outline: 'none',
        boxSizing: 'border-box'
    },
    inputFocus: {
        borderColor: '#667eea',
        boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)'
    },
    inputError: {
        borderColor: '#dc3545',
        backgroundColor: '#fff8f8'
    },
    inputSuccess: {
        borderColor: '#28a745',
        backgroundColor: '#f8fff8'
    },
    errorMessage: {
        color: '#dc3545',
        fontSize: '0.85em',
        marginTop: '5px',
        display: 'flex',
        alignItems: 'center',
        gap: '5px'
    },
    successMessage: {
        color: '#28a745',
        fontSize: '0.85em',
        marginTop: '5px',
        display: 'flex',
        alignItems: 'center',
        gap: '5px'
    },
    passwordStrength: {
        marginTop: '10px',
        padding: '10px',
        borderRadius: '8px',
        background: '#f8f9fa'
    },
    strengthBar: {
        display: 'flex',
        gap: '5px',
        marginBottom: '8px'
    },
    strengthSegment: {
        height: '5px',
        flex: 1,
        borderRadius: '5px',
        transition: 'all 0.3s'
    },
    strengthText: {
        fontSize: '0.9em',
        fontWeight: '500',
        textAlign: 'center'
    },
    requirements: {
        marginTop: '15px',
        padding: '15px',
        background: '#f8f9fa',
        borderRadius: '10px'
    },
    requirementItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '8px',
        fontSize: '0.9em',
        color: '#666'
    },
    requirementMet: {
        color: '#28a745'
    },
    requirementNotMet: {
        color: '#dc3545'
    },
    checkboxGroup: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '15px'
    },
    checkbox: {
        width: '18px',
        height: '18px',
        cursor: 'pointer'
    },
    checkboxLabel: {
        color: '#555',
        fontSize: '0.95em'
    },
    link: {
        color: '#667eea',
        textDecoration: 'none',
        fontWeight: '500',
        cursor: 'pointer'
    },
    button: {
        width: '100%',
        padding: '14px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        marginTop: '10px'
    },
    buttonDisabled: {
        opacity: 0.6,
        cursor: 'not-allowed'
    },
    buttonHover: {
        transform: 'translateY(-2px)',
        boxShadow: '0 10px 20px rgba(102, 126, 234, 0.3)'
    },
    footer: {
        textAlign: 'center',
        marginTop: '20px',
        color: '#666',
        fontSize: '0.95em'
    },
    passwordToggle: {
        position: 'absolute',
        right: '15px',
        top: '42px',
        cursor: 'pointer',
        color: '#666',
        userSelect: 'none'
    },
    alert: {
        padding: '15px',
        borderRadius: '10px',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
    },
    alertSuccess: {
        background: '#d4edda',
        color: '#155724',
        border: '1px solid #c3e6cb'
    },
    alertError: {
        background: '#f8d7da',
        color: '#721c24',
        border: '1px solid #f5c6cb'
    }
};

// ============================================
// PASSWORD STRENGTH CHECKER
// ============================================
const checkPasswordStrength = (password) => {
    const requirements = {
        minLength: password.length >= 8,
        hasUpperCase: /[A-Z]/.test(password),
        hasLowerCase: /[a-z]/.test(password),
        hasNumbers: /\d/.test(password),
        hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
        noSpaces: !/\s/.test(password)
    };

    const metCount = Object.values(requirements).filter(Boolean).length;
    
    let strength = 'weak';
    let score = 0;
    let color = '#dc3545';
    
    if (metCount <= 2) {
        strength = 'weak';
        score = 1;
        color = '#dc3545';
    } else if (metCount <= 4) {
        strength = 'medium';
        score = 2;
        color = '#ffc107';
    } else if (metCount <= 5) {
        strength = 'strong';
        score = 3;
        color = '#28a745';
    } else {
        strength = 'very strong';
        score = 4;
        color = '#20c997';
    }

    return { strength, score, color, requirements, metCount };
};

// ============================================
// EMAIL VALIDATION
// ============================================
const validateEmail = (email) => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'example.com'];
    
    const isValid = regex.test(email);
    const domain = email.split('@')[1];
    const hasValidDomain = domain ? domains.includes(domain.toLowerCase()) : false;
    
    return {
        isValid,
        hasValidDomain,
        domain: domain || ''
    };
};

// ============================================
// MAIN SIGNUP FORM COMPONENT
// ============================================
const SignupForm = () => {
    // Form state
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        dateOfBirth: '',
        acceptTerms: false,
        newsletter: false
    });

    // UI state
    const [touched, setTouched] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);
    const [passwordFocused, setPasswordFocused] = useState(false);

    // ========================================
    // VALIDATIONS
    // ========================================
    
    // Full name validation
    const validateFullName = (name) => {
        if (!name) return 'Full name is required';
        if (name.length < 2) return 'Name must be at least 2 characters';
        if (name.length > 50) return 'Name must be less than 50 characters';
        if (!/^[a-zA-Z\s]*$/.test(name)) return 'Name can only contain letters and spaces';
        return '';
    };

    // Email validation
    const validateEmailField = (email) => {
        if (!email) return 'Email is required';
        
        const { isValid, hasValidDomain, domain } = validateEmail(email);
        
        if (!isValid) return 'Please enter a valid email address';
        if (!hasValidDomain) return `Domain "${domain}" is not recognized`;
        
        return '';
    };

    // Phone validation (optional)
    const validatePhone = (phone) => {
        if (!phone) return '';
        const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        if (!phoneRegex.test(phone)) return 'Please enter a valid phone number';
        return '';
    };

    // Age validation
    const validateAge = (dob) => {
        if (!dob) return '';
        
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        
        if (age < 13) return 'You must be at least 13 years old to sign up';
        if (age > 120) return 'Please enter a valid date of birth';
        
        return '';
    };

    // Password match validation
    const validatePasswordMatch = (password, confirmPassword) => {
        if (!confirmPassword) return 'Please confirm your password';
        if (password !== confirmPassword) return 'Passwords do not match';
        return '';
    };

    // Get all validation errors
    const getValidationErrors = useCallback(() => {
        const errors = {};
        
        errors.fullName = validateFullName(formData.fullName);
        errors.email = validateEmailField(formData.email);
        errors.phone = validatePhone(formData.phone);
        errors.age = validateAge(formData.dateOfBirth);
        
        // Password strength is handled separately
        const passwordStrength = checkPasswordStrength(formData.password);
        if (formData.password && passwordStrength.strength === 'weak') {
            errors.password = 'Password is too weak';
        }
        
        errors.confirmPassword = validatePasswordMatch(
            formData.password, 
            formData.confirmPassword
        );
        
        if (!formData.acceptTerms) {
            errors.terms = 'You must accept the terms and conditions';
        }
        
        return errors;
    }, [formData]);

    // Check if form is valid
    const isFormValid = useMemo(() => {
        const errors = getValidationErrors();
        return Object.values(errors).every(error => !error) && 
               formData.fullName && 
               formData.email && 
               formData.password && 
               formData.acceptTerms;
    }, [getValidationErrors, formData]);

    // Password strength
    const passwordStrength = useMemo(() => {
        return checkPasswordStrength(formData.password);
    }, [formData.password]);

    // ========================================
    // HANDLERS
    // ========================================
    
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleBlur = (field) => {
        setTouched(prev => ({ ...prev, [field]: true }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Touch all fields to show validation errors
        const allFields = Object.keys(formData);
        const touchedFields = {};
        allFields.forEach(field => { touchedFields[field] = true; });
        setTouched(touchedFields);
        
        if (!isFormValid) {
            setSubmitStatus({
                type: 'error',
                message: 'Please fix the validation errors before submitting.'
            });
            return;
        }
        
        setIsSubmitting(true);
        
        // Simulate API call
        try {
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Success!
            setSubmitStatus({
                type: 'success',
                message: 'Account created successfully! Please check your email to verify.'
            });
            
            // Reset form after success
            setTimeout(() => {
                setFormData({
                    fullName: '',
                    email: '',
                    password: '',
                    confirmPassword: '',
                    phone: '',
                    dateOfBirth: '',
                    acceptTerms: false,
                    newsletter: false
                });
                setTouched({});
                setSubmitStatus(null);
            }, 3000);
            
        } catch (error) {
            setSubmitStatus({
                type: 'error',
                message: 'An error occurred. Please try again.'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    // Get input style based on validation state
    const getInputStyle = (fieldName, validationFn) => {
        const value = formData[fieldName];
        const isTouched = touched[fieldName];
        const error = validationFn ? validationFn(value) : '';
        
        let borderStyle = styles.input;
        
        if (isTouched) {
            if (error) {
                borderStyle = { ...borderStyle, ...styles.inputError };
            } else if (value) {
                borderStyle = { ...borderStyle, ...styles.inputSuccess };
            }
        }
        
        return borderStyle;
    };

    // ========================================
    // RENDER
    // ========================================
    
    return (
        <div style={styles.container}>
            <div style={styles.formCard}>
                <div style={styles.header}>
                    <h1 style={styles.title}>Create Account</h1>
                    <p style={styles.subtitle}>Join us today! It takes only a minute</p>
                </div>

                {/* Alert Message */}
                {submitStatus && (
                    <div style={{
                        ...styles.alert,
                        ...(submitStatus.type === 'success' ? styles.alertSuccess : styles.alertError)
                    }}>
                        <span>{submitStatus.type === 'success' ? '✅' : '❌'}</span>
                        <span>{submitStatus.message}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                    {/* Full Name Field */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Full Name *</label>
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            onBlur={() => handleBlur('fullName')}
                            placeholder="John Doe"
                            style={getInputStyle('fullName', validateFullName)}
                        />
                        {touched.fullName && validateFullName(formData.fullName) && (
                            <div style={styles.errorMessage}>
                                <span>⚠️</span>
                                <span>{validateFullName(formData.fullName)}</span>
                            </div>
                        )}
                        {touched.fullName && !validateFullName(formData.fullName) && formData.fullName && (
                            <div style={styles.successMessage}>
                                <span>✅</span>
                                <span>Valid name</span>
                            </div>
                        )}
                    </div>

                    {/* Email Field */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Email Address *</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={() => handleBlur('email')}
                            placeholder="you@example.com"
                            style={getInputStyle('email', validateEmailField)}
                        />
                        {touched.email && validateEmailField(formData.email) && (
                            <div style={styles.errorMessage}>
                                <span>⚠️</span>
                                <span>{validateEmailField(formData.email)}</span>
                            </div>
                        )}
                        {touched.email && !validateEmailField(formData.email) && formData.email && (
                            <div style={styles.successMessage}>
                                <span>✅</span>
                                <span>Valid email</span>
                            </div>
                        )}
                    </div>

                    {/* Phone Field (Optional) */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Phone Number (Optional)</label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            onBlur={() => handleBlur('phone')}
                            placeholder="+1 (555) 123-4567"
                            style={getInputStyle('phone', validatePhone)}
                        />
                        {touched.phone && validatePhone(formData.phone) && (
                            <div style={styles.errorMessage}>
                                <span>⚠️</span>
                                <span>{validatePhone(formData.phone)}</span>
                            </div>
                        )}
                    </div>

                    {/* Date of Birth */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Date of Birth</label>
                        <input
                            type="date"
                            name="dateOfBirth"
                            value={formData.dateOfBirth}
                            onChange={handleChange}
                            onBlur={() => handleBlur('dateOfBirth')}
                            style={getInputStyle('dateOfBirth', validateAge)}
                        />
                        {touched.dateOfBirth && validateAge(formData.dateOfBirth) && (
                            <div style={styles.errorMessage}>
                                <span>⚠️</span>
                                <span>{validateAge(formData.dateOfBirth)}</span>
                            </div>
                        )}
                    </div>

                    {/* Password Field */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Password *</label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                onBlur={() => handleBlur('password')}
                                onFocus={() => setPasswordFocused(true)}
                                placeholder="Create a strong password"
                                style={{
                                    ...styles.input,
                                    ...(formData.password && passwordStrength.strength === 'weak' ? styles.inputError : {}),
                                    ...(formData.password && passwordStrength.strength === 'strong' ? styles.inputSuccess : {})
                                }}
                            />
                            <span 
                                onClick={() => setShowPassword(!showPassword)}
                                style={styles.passwordToggle}
                            >
                                {showPassword ? '👁️' : '👁️‍🗨️'}
                            </span>
                        </div>
                        
                        {/* Password Strength Indicator */}
                        {formData.password && (
                            <div style={styles.passwordStrength}>
                                <div style={styles.strengthBar}>
                                    {[1, 2, 3, 4].map((segment) => (
                                        <div
                                            key={segment}
                                            style={{
                                                ...styles.strengthSegment,
                                                backgroundColor: segment <= passwordStrength.score ? 
                                                    passwordStrength.color : '#e0e0e0'
                                            }}
                                        />
                                    ))}
                                </div>
                                <div style={{ ...styles.strengthText, color: passwordStrength.color }}>
                                    {passwordStrength.strength.toUpperCase()} Password
                                </div>
                            </div>
                        )}

                        {/* Password Requirements (shown on focus) */}
                        {(passwordFocused || formData.password) && (
                            <div style={styles.requirements}>
                                <div style={styles.requirementItem}>
                                    <span style={passwordStrength.requirements.minLength ? styles.requirementMet : styles.requirementNotMet}>
                                        {passwordStrength.requirements.minLength ? '✅' : '❌'}
                                    </span>
                                    <span>At least 8 characters</span>
                                </div>
                                <div style={styles.requirementItem}>
                                    <span style={passwordStrength.requirements.hasUpperCase ? styles.requirementMet : styles.requirementNotMet}>
                                        {passwordStrength.requirements.hasUpperCase ? '✅' : '❌'}
                                    </span>
                                    <span>At least one uppercase letter</span>
                                </div>
                                <div style={styles.requirementItem}>
                                    <span style={passwordStrength.requirements.hasLowerCase ? styles.requirementMet : styles.requirementNotMet}>
                                        {passwordStrength.requirements.hasLowerCase ? '✅' : '❌'}
                                    </span>
                                    <span>At least one lowercase letter</span>
                                </div>
                                <div style={styles.requirementItem}>
                                    <span style={passwordStrength.requirements.hasNumbers ? styles.requirementMet : styles.requirementNotMet}>
                                        {passwordStrength.requirements.hasNumbers ? '✅' : '❌'}
                                    </span>
                                    <span>At least one number</span>
                                </div>
                                <div style={styles.requirementItem}>
                                    <span style={passwordStrength.requirements.hasSpecialChar ? styles.requirementMet : styles.requirementNotMet}>
                                        {passwordStrength.requirements.hasSpecialChar ? '✅' : '❌'}
                                    </span>
                                    <span>At least one special character (!@#$%^&*)</span>
                                </div>
                                <div style={styles.requirementItem}>
                                    <span style={passwordStrength.requirements.noSpaces ? styles.requirementMet : styles.requirementNotMet}>
                                        {passwordStrength.requirements.noSpaces ? '✅' : '❌'}
                                    </span>
                                    <span>No spaces allowed</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Confirm Password Field */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Confirm Password *</label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                onBlur={() => handleBlur('confirmPassword')}
                                placeholder="Confirm your password"
                                style={getInputStyle('confirmPassword', (value) => 
                                    validatePasswordMatch(formData.password, value)
                                )}
                            />
                            <span 
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                style={styles.passwordToggle}
                            >
                                {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                            </span>
                        </div>
                        {touched.confirmPassword && validatePasswordMatch(formData.password, formData.confirmPassword) && (
                            <div style={styles.errorMessage}>
                                <span>⚠️</span>
                                <span>{validatePasswordMatch(formData.password, formData.confirmPassword)}</span>
                            </div>
                        )}
                        {touched.confirmPassword && 
                         !validatePasswordMatch(formData.password, formData.confirmPassword) && 
                         formData.confirmPassword && (
                            <div style={styles.successMessage}>
                                <span>✅</span>
                                <span>Passwords match</span>
                            </div>
                        )}
                    </div>

                    {/* Terms and Conditions */}
                    <div style={styles.checkboxGroup}>
                        <input
                            type="checkbox"
                            name="acceptTerms"
                            checked={formData.acceptTerms}
                            onChange={handleChange}
                            style={styles.checkbox}
                            id="terms"
                        />
                        <label htmlFor="terms" style={styles.checkboxLabel}>
                            I accept the <a href="#" style={styles.link}>Terms of Service</a> and{' '}
                            <a href="#" style={styles.link}>Privacy Policy</a> *
                        </label>
                    </div>
                    {touched.acceptTerms && !formData.acceptTerms && (
                        <div style={styles.errorMessage}>
                            <span>⚠️</span>
                            <span>You must accept the terms and conditions</span>
                        </div>
                    )}

                    {/* Newsletter Option */}
                    <div style={styles.checkboxGroup}>
                        <input
                            type="checkbox"
                            name="newsletter"
                            checked={formData.newsletter}
                            onChange={handleChange}
                            style={styles.checkbox}
                            id="newsletter"
                        />
                        <label htmlFor="newsletter" style={styles.checkboxLabel}>
                            Subscribe to our newsletter for updates and offers
                        </label>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={!isFormValid || isSubmitting}
                        style={{
                            ...styles.button,
                            ...(!isFormValid || isSubmitting ? styles.buttonDisabled : {}),
                            ...(isFormValid && !isSubmitting ? styles.buttonHover : {})
                        }}
                        onMouseEnter={(e) => {
                            if (isFormValid && !isSubmitting) {
                                e.target.style.transform = styles.buttonHover.transform;
                                e.target.style.boxShadow = styles.buttonHover.boxShadow;
                            }
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'none';
                            e.target.style.boxShadow = 'none';
                        }}
                    >
                        {isSubmitting ? 'Creating Account...' : 'Create Account'}
                    </button>

                    {/* Login Link */}
                    <div style={styles.footer}>
                        Already have an account?{' '}
                        <a href="#" style={styles.link}>Log in</a>
                    </div>
                </form>
            </div>

            {/* Keyframe animation */}
            <style>
                {`
                    @keyframes slideUp {
                        from {
                            opacity: 0;
                            transform: translateY(20px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                `}
            </style>
        </div>
    );
};

export default SignupForm;