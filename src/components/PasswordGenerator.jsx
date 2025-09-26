import React, { useState, useCallback, useEffect } from 'react';
import { RefreshCw, Settings, Lock } from 'lucide-react';
import { Button } from './ui/Button';
import { Slider } from './ui/Slider';
import { Checkbox } from './ui/Checkbox';
import { PasswordInput } from './PasswordInput';
import { PasswordStrengthMeter } from './PasswordStrengthMeter';
import { generatePassword, estimatePasswordStrength } from '../utils/passwordGeneration';

export function PasswordGenerator() {
  const [password, setPassword] = useState('');
  const [strengthData, setStrengthData] = useState({ score: 0, label: 'weak', entropy: 0 });
  const [options, setOptions] = useState({
    length: 12,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: false,
    excludeAmbiguous: false,
    pronounceable: false,
  });

  const updateOption = useCallback((key, value) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  }, []);

  const generateNewPassword = useCallback(() => {
    try {
      const newPassword = generatePassword(options);
      setPassword(newPassword);
    } catch (error) {
      console.error('Password generation failed:', error);
      setPassword('');
    }
  }, [options]);

  // Update strength when password changes
  useEffect(() => {
    if (password) {
      const strength = estimatePasswordStrength(password);
      setStrengthData(strength);
    } else {
      setStrengthData({ score: 0, label: 'weak', entropy: 0 });
    }
  }, [password]);

  // Generate initial password
  useEffect(() => {
    generateNewPassword();
  }, []);

  // Regenerate when options change
  useEffect(() => {
    generateNewPassword();
  }, [options]);

  const hasAtLeastOneCharType = options.includeUppercase || 
    options.includeLowercase || 
    options.includeNumbers || 
    options.includeSymbols;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="card p-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <Lock className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">SecurePass Forge</h1>
          </div>
          <p className="text-muted-foreground">
            Generate cryptographically secure passwords for your applications
          </p>
        </div>

        {/* Password Display */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">Generated Password</label>
            <Button
              variant="secondary"
              size="sm"
              onClick={generateNewPassword}
              disabled={!hasAtLeastOneCharType}
              className="flex items-center space-x-2"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Generate</span>
            </Button>
          </div>
          
          <PasswordInput
            value={password}
            onChange={setPassword}
            withStrengthMeter={true}
            strengthData={strengthData}
            readOnly
          />
        </div>

        {/* Options */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Settings className="h-4 w-4 text-muted-foreground" />
            <h3 className="text-sm font-medium text-foreground">Password Options</h3>
          </div>

          {/* Length Slider */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm text-muted-foreground">Length</label>
              <span className="text-sm font-medium text-foreground">{options.length}</span>
            </div>
            <Slider
              value={[options.length]}
              onValueChange={([value]) => updateOption('length', value)}
              min={4}
              max={64}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>4</span>
              <span>64</span>
            </div>
          </div>

          {/* Character Type Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Checkbox
              checked={options.includeUppercase}
              onCheckedChange={(checked) => updateOption('includeUppercase', checked)}
            >
              Uppercase letters (A-Z)
            </Checkbox>
            
            <Checkbox
              checked={options.includeLowercase}
              onCheckedChange={(checked) => updateOption('includeLowercase', checked)}
            >
              Lowercase letters (a-z)
            </Checkbox>
            
            <Checkbox
              checked={options.includeNumbers}
              onCheckedChange={(checked) => updateOption('includeNumbers', checked)}
            >
              Numbers (0-9)
            </Checkbox>
            
            <Checkbox
              checked={options.includeSymbols}
              onCheckedChange={(checked) => updateOption('includeSymbols', checked)}
            >
              Symbols (!@#$%^&*)
            </Checkbox>
          </div>

          {/* Advanced Options */}
          <div className="space-y-3 border-t border-border pt-4">
            <h4 className="text-sm font-medium text-foreground">Advanced Options</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Checkbox
                checked={options.excludeAmbiguous}
                onCheckedChange={(checked) => updateOption('excludeAmbiguous', checked)}
              >
                Exclude ambiguous (il1Lo0O)
              </Checkbox>
              
              <Checkbox
                checked={options.pronounceable}
                onCheckedChange={(checked) => updateOption('pronounceable', checked)}
              >
                Make pronounceable
              </Checkbox>
            </div>
          </div>

          {/* Error State */}
          {!hasAtLeastOneCharType && (
            <div className="p-3 bg-strength-weak/10 border border-strength-weak/20 rounded-md">
              <p className="text-sm text-strength-weak">
                Please select at least one character type to generate a password.
              </p>
            </div>
          )}
        </div>

        {/* Password Strength Details */}
        {password && (
          <div className="border-t border-border pt-4">
            <PasswordStrengthMeter 
              strength={strengthData} 
              entropy={strengthData.entropy}
            />
          </div>
        )}
      </div>
    </div>
  );
}