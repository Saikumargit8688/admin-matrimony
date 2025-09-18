
// Unit tests for: countApprovals


import { ApprovalsComponent } from 'src/app/dashboard/doc-approvals-page/approvals.component';



// Mock classes
class MockMatSnackBar {
  open = jest.fn();
}

class MockRouter {
  navigate = jest.fn();
}

class MockMatDialog {
  open = jest.fn().mockReturnValue({
    afterClosed: jest.fn().mockReturnValue({
      subscribe: jest.fn(),
    }),
  });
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
  let mockSnackBar: MockMatSnackBar;
  let mockRouter: MockRouter;
  let mockDialog: MockMatDialog;
  let mockRestapiService: MockRestapiService;
  let mockSessionService: MockSessionService;

  beforeEach(() => {
    mockSnackBar = new MockMatSnackBar();
    mockRouter = new MockRouter();
    mockDialog = new MockMatDialog();
    mockRestapiService = new MockRestapiService();
    mockSessionService = new MockSessionService();

    component = new ApprovalsComponent(
      mockSnackBar as any,
      mockRouter as any,
      mockDialog as any,
      mockSessionService as any,
      mockRestapiService as any
    );
  });

  describe('Happy Paths', () => {
    it('should correctly count approvals when all documents are approved', () => {
      const data = {
        images: [{ status: 'R' }, { status: 'R' }],
        salDocs: [{ status: 'R' }],
        eduDocs: [{ status: 'R' }, { status: 'R' }, { status: 'R' }],
        idDocs: [{ status: 'R' }],
      };

      const result = component.countApprovals(data);

      expect(result).toEqual({
        images: 2,
        salDocs: 1,
        eduDocs: 3,
        idDocs: 1,
        totalApprovals: 7,
      });
    });

    it('should return zero counts when no documents are approved', () => {
      const data = {
        images: [{ status: 'P' }, { status: 'P' }],
        salDocs: [{ status: 'P' }],
        eduDocs: [{ status: 'P' }, { status: 'P' }, { status: 'P' }],
        idDocs: [{ status: 'P' }],
      };

      const result = component.countApprovals(data);

      expect(result).toEqual({
        images: 0,
        salDocs: 0,
        eduDocs: 0,
        idDocs: 0,
        totalApprovals: 0,
      });
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty data gracefully', () => {
      const data = {
        images: [],
        salDocs: [],
        eduDocs: [],
        idDocs: [],
      };

      const result = component.countApprovals(data);

      expect(result).toEqual({
        images: 0,
        salDocs: 0,
        eduDocs: 0,
        idDocs: 0,
        totalApprovals: 0,
      });
    });

    it('should handle mixed status documents', () => {
      const data = {
        images: [{ status: 'R' }, { status: 'P' }],
        salDocs: [{ status: 'R' }, { status: 'P' }],
        eduDocs: [{ status: 'P' }, { status: 'R' }],
        idDocs: [{ status: 'R' }, { status: 'P' }],
      };

      const result = component.countApprovals(data);

      expect(result).toEqual({
        images: 1,
        salDocs: 1,
        eduDocs: 1,
        idDocs: 1,
        totalApprovals: 4,
      });
    });

    it('should handle null or undefined data', () => {
      const data = {
        images: null,
        salDocs: undefined,
        eduDocs: [],
        idDocs: [],
      };

      const result = component.countApprovals(data);

      expect(result).toEqual({
        images: 0,
        salDocs: 0,
        eduDocs: 0,
        idDocs: 0,
        totalApprovals: 0,
      });
    });
  });
});

// End of unit tests for: countApprovals
