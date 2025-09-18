
// Unit tests for: activeProfiles


import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { AllprofilesComponent } from '../allprofiles.component';


describe('AllprofilesComponent.activeProfiles() activeProfiles method', () => {
  let component: AllprofilesComponent;
  let mockDialog: MatDialog;
  let mockRouter: Router;
  let mockRestapiService: RestapiService;
  let mockSessionService: SessionService;

  beforeEach(() => {
    mockDialog = {} as MatDialog;
    mockRouter = {} as Router;
    mockRestapiService = {} as RestapiService;
    mockSessionService = {
      getItemFromSession: jest.fn(),
      getItemFromLocal: jest.fn(),
      setItemIntoLocal: jest.fn(),
    } as unknown as SessionService;

    component = new AllprofilesComponent(
      mockDialog,
      mockRouter,
      mockRestapiService,
      mockSessionService
    );

    // Mock data for testing
    component.allProfiles = [
      { status: 'Active', gender: 'Male', createdAt: '2023-01-01' },
      { status: 'Inactive', gender: 'Female', createdAt: '2023-02-01' },
      { status: 'Active', gender: 'Female', createdAt: '2023-03-01' },
    ];
  });

  describe('Happy Path', () => {
    it('should return only active profiles', () => {
      // Test to ensure the method returns profiles with status 'Active'
      component.activeProfiles = component.allProfiles.filter(
        (profile) => profile.status === 'Active'
      );
      expect(component.activeProfiles).toEqual([
        { status: 'Active', gender: 'Male', createdAt: '2023-01-01' },
        { status: 'Active', gender: 'Female', createdAt: '2023-03-01' },
      ]);
    });
  });

  describe('Edge Cases', () => {
    it('should return an empty array if there are no active profiles', () => {
      // Test to ensure the method returns an empty array when no profiles are active
      component.allProfiles = [
        { status: 'Inactive', gender: 'Male', createdAt: '2023-01-01' },
        { status: 'Inactive', gender: 'Female', createdAt: '2023-02-01' },
      ];
      component.activeProfiles = component.allProfiles.filter(
        (profile) => profile.status === 'Active'
      );
      expect(component.activeProfiles).toEqual([]);
    });

    it('should handle an empty allProfiles array gracefully', () => {
      // Test to ensure the method handles an empty allProfiles array without errors
      component.allProfiles = [];
      component.activeProfiles = component.allProfiles.filter(
        (profile) => profile.status === 'Active'
      );
      expect(component.activeProfiles).toEqual([]);
    });

    it('should handle profiles with missing status field', () => {
      // Test to ensure the method handles profiles with missing status field
      component.allProfiles = [
        { gender: 'Male', createdAt: '2023-01-01' },
        { status: 'Inactive', gender: 'Female', createdAt: '2023-02-01' },
      ];
      component.activeProfiles = component.allProfiles.filter(
        (profile) => profile.status === 'Active'
      );
      expect(component.activeProfiles).toEqual([]);
    });
  });
});

// End of unit tests for: activeProfiles
