/**
 * Forms Module
 *
 * A form is a submittable entry type: fetch its definition and submit to it through the Publishing API.
 * Submissions are entries of that type (see the entries module).
 */

import { HttpClient, MarvinValidationError } from '../core';
import type { PlatformForm, PlatformFormSubmission } from './types';

export class FormsModule {
  constructor(private http: HttpClient) {}

  /**
   * Validate form submission data
   * - Prevents XSS by checking for script tags
   * - Validates data is a proper object
   * - Checks for reasonable size limits
   */
  private validateFormData(data: Record<string, unknown>): void {
    if (!data || typeof data !== 'object') {
      throw new MarvinValidationError('Form data must be a valid object');
    }

    // Check for reasonable payload size (1MB limit)
    const jsonString = JSON.stringify(data);
    const sizeInBytes = new Blob([jsonString]).size;
    if (sizeInBytes > 1024 * 1024) {
      throw new MarvinValidationError('Form data exceeds maximum size of 1MB');
    }

    // Basic XSS prevention - check for script tags in string values
    const checkForScripts = (value: unknown): void => {
      if (typeof value === 'string') {
        if (/<script[\s\S]*?>[\s\S]*?<\/script>/gi.test(value)) {
          throw new MarvinValidationError('Form data contains potentially malicious content');
        }
      } else if (Array.isArray(value)) {
        value.forEach(checkForScripts);
      } else if (value && typeof value === 'object') {
        Object.values(value).forEach(checkForScripts);
      }
    };

    Object.values(data).forEach(checkForScripts);
  }

  /**
   * Get a published form by slug (Publishing API - public access)
   */
  async getPublishedForm(workspaceSlug: string, formSlug: string): Promise<PlatformForm> {
    const validWorkspace = this.http.validatePathParam(workspaceSlug, 'workspace slug');
    const validForm = this.http.validatePathParam(formSlug, 'form slug');
    return this.http.get<PlatformForm>(`/api/publish/${validWorkspace}/forms/${validForm}`);
  }

  /**
   * Submit data to a published form (Publishing API - public access)
   * Validates data before submission to prevent XSS and malicious content
   */
  async submitForm(workspaceSlug: string, formSlug: string, data: Record<string, unknown>): Promise<PlatformFormSubmission> {
    // Validate slugs
    const validWorkspace = this.http.validatePathParam(workspaceSlug, 'workspace slug');
    const validForm = this.http.validatePathParam(formSlug, 'form slug');

    // Validate form data
    this.validateFormData(data);

    // The route takes the submitted field values themselves (and `captchaToken` or the honeypot field beside them) as its body: it
    // validates that object against the entry type's fields. Wrapped as `{ dataJson: data }` every field looked missing.
    return this.http.post<PlatformFormSubmission>(`/api/publish/${validWorkspace}/forms/${validForm}/submit`, data);
  }

  /**
   * Get entries for a published resource (Publishing API - public access)
   */
  async getPublishedResourceEntries(workspaceSlug: string, resourceSlug: string): Promise<unknown[]> {
    const validWorkspace = this.http.validatePathParam(workspaceSlug, 'workspace slug');
    const validResource = this.http.validatePathParam(resourceSlug, 'resource slug');
    return this.http.get<unknown[]>(`/api/publish/${validWorkspace}/resources/${validResource}/entries`);
  }
}
