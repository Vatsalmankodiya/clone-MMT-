/**
 * Preservation Property Tests for AdminDashboard CSS Variables
 * 
 * **Validates: Requirements 3.1, 3.2, 3.3, 3.4**
 * 
 * IMPORTANT: This test follows observation-first methodology
 * 
 * This test verifies that existing CSS variables in the :root section
 * remain unchanged after the fix is applied. It captures the baseline
 * behavior on UNFIXED code and ensures no regressions occur.
 * 
 * EXPECTED OUTCOME: Tests PASS (confirms baseline behavior to preserve)
 */

import fs from 'fs';
import path from 'path';

describe('Property 2: Preservation - Existing CSS Variables Unchanged', () => {
  const cssFilePath = path.join(__dirname, 'AdminDashboard.css');
  let cssContent;
  let rootSection;

  const getNormalizedVariableValue = (section, variable) => {
    const variableRegex = new RegExp(
      `${variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:\\s*([^;]+);`,
      'i'
    );
    const match = section.match(variableRegex);

    expect(match).not.toBeNull();

    return match[1].trim().replace(/\s+/g, ' ').trim();
  };

  // Existing CSS variables that MUST remain unchanged
  // These values are captured from the UNFIXED code as the baseline
  const EXISTING_VARIABLES = {
    '--primary-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    '--secondary-gradient': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    '--success-gradient': 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    '--warning-gradient': 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    '--danger-gradient': 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    '--glass-bg': 'rgba(255, 255, 255, 0.1)',
    '--glass-border': 'rgba(255, 255, 255, 0.2)',
    '--text-primary': '#f8fafc',
    '--text-secondary': '#e2e8f0',
    '--text-muted': '#94a3b8',
    '--transition': 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '--transition-fast': 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '--shadow-sm': '0 2px 8px rgba(0, 0, 0, 0.1)',
    '--shadow-md': '0 4px 16px rgba(0, 0, 0, 0.15)',
    '--shadow-lg': '0 8px 32px rgba(0, 0, 0, 0.25)',
    '--radius-sm': '8px',
    '--radius-md': '12px',
    '--radius-lg': '20px',
    '--radius-full': '9999px',
    '--sidebar-bg': '#030a15',
    '--sidebar-hover-bg': 'rgba(255, 255, 255, 0.05)',
    '--sidebar-width': '280px',
    '--sidebar-collapsed': '88px',
    '--text-sidebar': 'rgba(255, 255, 255, 0.8)',
    '--border-sidebar': 'rgba(255, 255, 255, 0.1)'
  };

  beforeAll(() => {
    // Read the CSS file
    cssContent = fs.readFileSync(cssFilePath, 'utf-8');
    
    // Extract the :root section
    const rootMatch = cssContent.match(/:root\s*\{([^}]+)\}/);
    rootSection = rootMatch ? rootMatch[1] : '';
  });

  describe('Existing Variable Definitions Preserved', () => {
    test.each(Object.entries(EXISTING_VARIABLES))(
      'CSS variable %s should maintain its exact value',
      (variable, expectedValue) => {
        const normalizedExpected = expectedValue.replace(/\s+/g, ' ').trim();
        const normalizedActual = getNormalizedVariableValue(rootSection, variable);

        expect(normalizedActual).toBe(normalizedExpected);
      }
    );

    test('all existing variables should be present in :root', () => {
      const missingVariables = Object.keys(EXISTING_VARIABLES).filter(variable => {
        const variableRegex = new RegExp(
          `${variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`,
          'i'
        );
        return !variableRegex.test(rootSection);
      });

      // All existing variables should still be defined
      expect(missingVariables).toEqual([]);
    });

    test('no existing variables should be removed', () => {
      const existingVariableCount = Object.keys(EXISTING_VARIABLES).length;
      
      // Count how many of the existing variables are still present
      const presentCount = Object.keys(EXISTING_VARIABLES).filter(variable => {
        const variableRegex = new RegExp(
          `${variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`,
          'i'
        );
        return variableRegex.test(rootSection);
      }).length;

      // All existing variables should still be present
      expect(presentCount).toBe(existingVariableCount);
    });
  });

  describe('Variable Value Integrity', () => {
    test('gradient variables should maintain exact gradient definitions', () => {
      const gradientVariables = Object.entries(EXISTING_VARIABLES)
        .filter(([key]) => key.includes('gradient'));

      gradientVariables.forEach(([variable, expectedValue]) => {
        const normalizedExpected = expectedValue.replace(/\s+/g, ' ').trim();
        const normalizedActual = getNormalizedVariableValue(rootSection, variable);

        expect(normalizedActual).toBe(normalizedExpected);
      });
    });

    test('color variables should maintain exact color values', () => {
      const colorVariables = Object.entries(EXISTING_VARIABLES)
        .filter(([key]) => 
          key.includes('text') || 
          key.includes('glass') || 
          key.includes('sidebar-bg') ||
          key.includes('border')
        );

      colorVariables.forEach(([variable, expectedValue]) => {
        const normalizedExpected = expectedValue.replace(/\s+/g, ' ').trim();
        const normalizedActual = getNormalizedVariableValue(rootSection, variable);

        expect(normalizedActual).toBe(normalizedExpected);
      });
    });

    test('dimension variables should maintain exact values with units', () => {
      const dimensionVariables = Object.entries(EXISTING_VARIABLES)
        .filter(([key]) => 
          key.includes('radius') || 
          key.includes('width') || 
          key.includes('shadow')
        );

      dimensionVariables.forEach(([variable, expectedValue]) => {
        const normalizedExpected = expectedValue.replace(/\s+/g, ' ').trim();
        const normalizedActual = getNormalizedVariableValue(rootSection, variable);

        expect(normalizedActual).toBe(normalizedExpected);
      });
    });

    test('transition variables should maintain exact timing functions', () => {
      const transitionVariables = Object.entries(EXISTING_VARIABLES)
        .filter(([key]) => key.includes('transition'));

      transitionVariables.forEach(([variable, expectedValue]) => {
        const normalizedExpected = expectedValue.replace(/\s+/g, ' ').trim();
        const normalizedActual = getNormalizedVariableValue(rootSection, variable);

        expect(normalizedActual).toBe(normalizedExpected);
      });
    });
  });

  describe('CSS Structure Preservation', () => {
    test(':root section should exist and be properly formatted', () => {
      const rootMatch = cssContent.match(/:root\s*\{([^}]+)\}/);
      
      expect(rootMatch).not.toBeNull();
      expect(rootMatch[1]).toBeTruthy();
    });

    test('existing variables should be in the first :root section', () => {
      // Find the first :root section
      const firstRootMatch = cssContent.match(/:root\s*\{([^}]+)\}/);
      
      expect(firstRootMatch).not.toBeNull();

      const firstRootContent = firstRootMatch[1];
      
      // Check that all existing variables are in the first :root section
      const variablesInFirstRoot = Object.keys(EXISTING_VARIABLES).filter(variable => {
        const variableRegex = new RegExp(
          `${variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`,
          'i'
        );
        return variableRegex.test(firstRootContent);
      });

      // All existing variables should be in the first :root section
      expect(variablesInFirstRoot.length).toBe(Object.keys(EXISTING_VARIABLES).length);
    });

    test('CSS file should remain valid after any changes', () => {
      // Basic CSS syntax validation
      const openBraces = (cssContent.match(/\{/g) || []).length;
      const closeBraces = (cssContent.match(/\}/g) || []).length;
      
      // Braces should be balanced
      expect(openBraces).toBe(closeBraces);
    });
  });

  describe('Baseline Behavior Documentation', () => {
    test('document all existing variables for regression prevention', () => {
      console.log('\n=== BASELINE CSS VARIABLES ===');
      console.log('The following variables MUST remain unchanged:');
      
      Object.entries(EXISTING_VARIABLES).forEach(([variable, value]) => {
        console.log(`  ${variable}: ${value}`);
      });
      
      console.log(`\nTotal existing variables: ${Object.keys(EXISTING_VARIABLES).length}`);
      console.log('==============================\n');

      // This test always passes - it's for documentation
      expect(Object.keys(EXISTING_VARIABLES).length).toBeGreaterThan(0);
    });

    test('verify no existing variables have been accidentally modified', () => {
      const modifiedVariables = [];

      Object.entries(EXISTING_VARIABLES).forEach(([variable, expectedValue]) => {
        const variableRegex = new RegExp(
          `${variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:\\s*([^;]+);`,
          'i'
        );
        const match = rootSection.match(variableRegex);

        if (!match) {
          modifiedVariables.push({
            variable,
            expected: expectedValue.replace(/\s+/g, ' ').trim(),
            actual: 'MISSING'
          });
          return;
        }

        const actualValue = match[1].trim();
        const normalizedExpected = expectedValue.replace(/\s+/g, ' ').trim();
        const normalizedActual = actualValue.replace(/\s+/g, ' ').trim();
        
        if (normalizedActual !== normalizedExpected) {
          modifiedVariables.push({
            variable,
            expected: normalizedExpected,
            actual: normalizedActual
          });
        }
      });

      if (modifiedVariables.length > 0) {
        console.log('\n=== MODIFIED VARIABLES DETECTED ===');
        modifiedVariables.forEach(({ variable, expected, actual }) => {
          console.log(`  ${variable}:`);
          console.log(`    Expected: ${expected}`);
          console.log(`    Actual:   ${actual}`);
        });
        console.log('===================================\n');
      }

      // No variables should be modified
      expect(modifiedVariables).toEqual([]);
    });
  });
});
