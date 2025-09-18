
// Unit tests for: verifyDocsByCategory


import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { of, throwError } from 'rxjs';
import { ApprovalsComponent } from '../approvals.component';


describe('ApprovalsComponent.verifyDocsByCategory() verifyDocsByCategory method', () => {
  let component: ApprovalsComponent;
  let mockRouter: Router;
  let mockDialog: MatDialog;
  let mockSessionService: SessionService;
  let mockRestapiService: RestapiService;

  beforeEach(() => {
    mockRouter = {} as Router;
    mockDialog = {} as MatDialog;
    mockSessionService = {
      getItemFromSession: jest.fn()
    } as unknown as SessionService;
    mockRestapiService = {
      patchAPI: jest.fn()
    } as unknown as RestapiService;

    component = new ApprovalsComponent(mockRouter, mockDialog, mockSessionService, mockRestapiService);
  });

  describe('Happy Path', () => {
    it('should call patchAPI with correct parameters and handle success response', () => {
      // Arrange
      const customerId = '123';
      const profileId = '456';
      const expectedPath = `customer/${customerId}/profile/${profileId}/docs/verify`;
      const expectedBody = {
        eduDoc: 'Y',
        salDoc: 'Y',
        idDoc: 'Y'
      };
      const mockResponse = { success: true };
      jest.spyOn(mockSessionService, 'getItemFromSession')
        .mockImplementation((key) => {
          if (key === Resources.SessionStorageKeys.CustomerId) return customerId;
          if (key === Resources.SessionStorageKeys.ProfileId) return profileId;
          return null;
        });
      jest.spyOn(mockRestapiService, 'patchAPI').mockReturnValue(of(mockResponse));

      // Act
      component.verifyDocsByCategory();

      // Assert
      expect(mockRestapiService.patchAPI).toHaveBeenCalledWith(expectedPath, expectedBody);
    });
  });

  describe('Edge Cases', () => {
    it('should handle error response from patchAPI', () => {
      // Arrange
      const customerId = '123';
      const profileId = '456';
      const expectedPath = `customer/${customerId}/profile/${profileId}/docs/verify`;
      const expectedBody = {
        eduDoc: 'Y',
        salDoc: 'Y',
        idDoc: 'Y'
      };
      const mockError = new Error('Network error');
      jest.spyOn(mockSessionService, 'getItemFromSession')
        .mockImplementation((key) => {
          if (key === Resources.SessionStorageKeys.CustomerId) return customerId;
          if (key === Resources.SessionStorageKeys.ProfileId) return profileId;
          return null;
        });
      jest.spyOn(mockRestapiService, 'patchAPI').mockReturnValue(throwError(mockError));

      // Act
      component.verifyDocsByCategory();

      // Assert
      expect(mockRestapiService.patchAPI).toHaveBeenCalledWith(expectedPath, expectedBody);
    });

    it('should handle missing session data gracefully', () => {
      // Arrange
      jest.spyOn(mockSessionService, 'getItemFromSession').mockReturnValue(null);

      // Act
      component.verifyDocsByCategory();

      // Assert
      expect(mockRestapiService.patchAPI).not.toHaveBeenCalled();
    });
  });
});

// End of unit tests for: verifyDocsByCategory
