
// Unit tests for: countApprovals


import { ApprovalsComponent } from '../approvals.component';


// Mock classes
class MockRouter {
  navigate = jest.fn();
}

class MockMatDialog {
  open = jest.fn();
}

class MockRestapiService {
  getAPI = jest.fn();
  postAPI = jest.fn();
  patchAPI = jest.fn();
}

class MockSessionService {
  getItemFromSession = jest.fn();
}

describe('ApprovalsComponent.countApprovals() countApprovals method', () => {
  let component: ApprovalsComponent;
  let mockRouter: MockRouter;
  let mockDialog: MockMatDialog;
  let mockRestapiService: MockRestapiService;
  let mockSessionService: MockSessionService;

  beforeEach(() => {
    mockRouter = new MockRouter() as any;
    mockDialog = new MockMatDialog() as any;
    mockRestapiService = new MockRestapiService() as any;
    mockSessionService = new MockSessionService() as any;

    component = new ApprovalsComponent(
      mockRouter as any,
      mockDialog as any,
      mockSessionService as any,
      mockRestapiService as any
    );
  });

  describe('Happy Path', () => {
    it('should correctly count approvals for images, salDocs, eduDocs, and idDocs', () => {
      // Arrange
      const mockData = {
        images: [{ status: 'R' }, { status: 'N' }],
        salDocs: [{ status: 'R' }, { status: 'R' }],
        eduDocs: [{ status: 'N' }],
        idDocs: [{ status: 'R' }]
      };

      // Act
      const result = component.countApprovals(mockData);

      // Assert
      expect(result).toEqual({
        images: 1,
        salDocs: 2,
        eduDocs: 0,
        idDocs: 1,
        totalApprovals: 4
      });
    });
  });

  describe('Edge Cases', () => {
    it('should return zero counts when all documents have status other than "R"', () => {
      // Arrange
      const mockData = {
        images: [{ status: 'N' }],
        salDocs: [{ status: 'N' }],
        eduDocs: [{ status: 'N' }],
        idDocs: [{ status: 'N' }]
      };

      // Act
      const result = component.countApprovals(mockData);

      // Assert
      expect(result).toEqual({
        images: 0,
        salDocs: 0,
        eduDocs: 0,
        idDocs: 0,
        totalApprovals: 0
      });
    });

    it('should handle empty data arrays gracefully', () => {
      // Arrange
      const mockData = {
        images: [],
        salDocs: [],
        eduDocs: [],
        idDocs: []
      };

      // Act
      const result = component.countApprovals(mockData);

      // Assert
      expect(result).toEqual({
        images: 0,
        salDocs: 0,
        eduDocs: 0,
        idDocs: 0,
        totalApprovals: 0
      });
    });

    it('should handle missing data properties gracefully', () => {
      // Arrange
      const mockData = {};

      // Act
      const result = component.countApprovals(mockData as any);

      // Assert
      expect(result).toEqual({
        images: 0,
        salDocs: 0,
        eduDocs: 0,
        idDocs: 0,
        totalApprovals: 0
      });
    });
  });
});

// End of unit tests for: countApprovals
