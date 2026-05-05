/**
 * Bug Condition Exploration Test for AdminDashboard CSS Variables
 * 
 * **Validates: Requirements 1.1, 1.2, 1.3**
 * 
 * CRITICAL: This test MUST FAIL on unfixed code - failure confirms the bug exists
 * 
 * This test verifies that the 14 CSS variables are currently undefined in the :root
 * section of AdminDashboard.css, causing styling issues.
 * 
 * EXPECTED OUTCOME: Test FAILS (this is correct - it proves the bug exists)
 */

import fs from 'fs';
import path from 'path';

describe('Bug Condition Exploration - Undefined CSS Variables', () => {
  const cssFilePath = path.join(__dirname, 'AdminDashboard.css');
  let cssContent;
  let rootSection;

  // The 14 missing CSS variables that should be defined
  const MISSING_VARIABLES = [
    '--page-bg',
    '--card-bg',
    '--accent',
    '--accent-gradient',
    '--accent-glow',
    '--accent-dim',
    '--danger',
    '--danger-dim',
    '--danger-glow',
    '--primary-color',
    '--primary-glow',
    '--border-subtle',
    '--modal-dark-surface',
    '--radius-xl'
  ];

  beforeAll(() => {
    // Read the CSS file
    cssContent = fs.readFileSync(cssFilePath, 'utf-8');
    
    // Extract the :root section
    const rootMatch = cssContent.match(/:root\s*\{([^}]+)\}/);
    rootSection = rootMatch ? rootMatch[1] : '';
  });

  describe('Property 1: Bug Condition - Undefined CSS Variables Detection', () => {
    test.each(MISSING_VARIABLES)(
      'CSS variable %s should be defined in :root section',
      (variable) => {
        // Check if the variable is defined in the :root section
        const variableRegex = new RegExp(`${variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`, 'i');
        const isDefined = variableRegex.test(rootSection);

        // This test expects the variable to be defined
        // On unfixed code, this will FAIL because the variables are missing
        expect(isDefined).toBe(true);
      }
    );

    test('all 14 CSS variables should be defined in :root', () => {
      const undefinedVariables = MISSING_VARIABLES.filter(variable => {
        const variableRegex = new RegExp(`${variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`, 'i');
        return !variableRegex.test(rootSection);
      });

      // This will fail on unfixed code and show which variables are missing
      expect(undefinedVariables).toEqual([]);
    });
  });

  describe('Counterexample Documentation - Variables Used But Not Defined', () => {
    test('document which variables are referenced but undefined', () => {
      const usedVariables = [];
      
      MISSING_VARIABLES.forEach(variable => {
        // Check if variable is used in the CSS file
        const usageRegex = new RegExp(`var\\(${variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)`, 'g');
        const matches = cssContent.match(usageRegex);
        
        if (matches && matches.length > 0) {
          // Check if it's defined in :root
          const variableRegex = new RegExp(`${variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`, 'i');
          const isDefined = variableRegex.test(rootSection);
          
          if (!isDefined) {
            usedVariables.push({
              variable,
              usageCount: matches.length
            });
          }
        }
      });

      // Document the counterexamples
      console.log('\n=== COUNTEREXAMPLES FOUND ===');
      console.log('The following CSS variables are used but NOT defined in :root:');
      usedVariables.forEach(({ variable, usageCount }) => {
        console.log(`  - ${variable}: used ${usageCount} time(s)`);
      });
      console.log('=============================\n');

      // This test will fail on unfixed code, documenting the bug
      expect(usedVariables.length).toBe(0);
    });
  });

  describe('Element Impact Analysis', () => {
    const AFFECTED_ELEMENTS = [
      { selector: '.sidebar-toggle', variables: ['--page-bg', '--card-bg', '--accent'] },
      { selector: '.profile-avatar', variables: ['--accent-gradient', '--accent-glow'] },
      { selector: '.logout-btn-sidebar', variables: ['--danger-dim', '--danger', '--danger-glow'] },
      { selector: '.stat-card', variables: ['--card-bg', '--border-subtle', '--accent-gradient', '--accent'] },
      { selector: '.admin-main', variables: ['--page-bg'] },
      { selector: '.dashboard-section', variables: ['--card-bg', '--border-subtle'] },
      { selector: '.booking-stat-card', variables: ['--border-subtle', '--accent', '--accent-glow', '--accent-dim'] },
      { selector: '.activity-list::before', variables: ['--primary-color', '--primary-glow'] },
      { selector: '.activity-item', variables: ['--border-subtle', '--radius-xl', '--primary-color'] },
      { selector: '.modal-content-glass', variables: ['--modal-dark-surface'] },
      { selector: '.retry-btn', variables: ['--accent-gradient', '--accent-glow'] },
      { selector: '.booking-badge', variables: ['--accent-dim', '--accent'] }
    ];

    test('document elements affected by undefined variables', () => {
      const affectedElements = [];

      AFFECTED_ELEMENTS.forEach(({ selector, variables }) => {
        const undefinedVars = variables.filter(variable => {
          const variableRegex = new RegExp(`${variable.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`, 'i');
          return !variableRegex.test(rootSection);
        });

        if (undefinedVars.length > 0) {
          affectedElements.push({
            selector,
            undefinedVariables: undefinedVars
          });
        }
      });

      // Document which elements are affected
      console.log('\n=== AFFECTED ELEMENTS ===');
      console.log('The following elements use undefined CSS variables:');
      affectedElements.forEach(({ selector, undefinedVariables }) => {
        console.log(`  ${selector}:`);
        undefinedVariables.forEach(variable => {
          console.log(`    - ${variable}`);
        });
      });
      console.log('=========================\n');

      // This test will fail on unfixed code, showing which elements are affected
      expect(affectedElements.length).toBe(0);
    });
  });
});
