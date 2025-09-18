
// Unit tests for: getBankDetails


import { of, throwError } from 'rxjs';
import { BankDetailsComponent } from '../bank-details.component';


// Mock classes
class MockRestapiService {
  getAPI = jest.fn();
}

class MockSessionService {}

class MockRouter {
  navigate = jest.fn();
}

class MockMatDialog {}

class MockFormBuilder {}

class MockMatDialogRef {
  close = jest.fn();
}

describe('BankDetailsComponent.getBankDetails() getBankDetails method', () => {
  let component: BankDetailsComponent;
  let mockRestapi: MockRestapiService;
  let mockSessionService: MockSessionService;
  let mockRouter: MockRouter;
  let mockDialog: MockMatDialog;
  let mockFormBuilder: MockFormBuilder;
  let mockDialogRef: MockMatDialogRef;
  let mockData: any;

  beforeEach(() => {
    mockRestapi = new MockRestapiService() as any;
    mockSessionService = new MockSessionService() as any;
    mockRouter = new MockRouter() as any;
    mockDialog = new MockMatDialog() as any;
    mockFormBuilder = new MockFormBuilder() as any;
    mockDialogRef = new MockMatDialogRef() as any;
    mockData = { customerId: '123' };

    component = new BankDetailsComponent(
      mockRestapi,
      mockSessionService,
      mockRouter,
      mockDialog,
      mockFormBuilder,
      mockDialogRef,
      mockData
    );
  });

  describe('Happy Path', () => {
    it('should fetch bank details successfully', () => {
      // Arrange
      const bankDetailsMock = { accountNumber: '1234567890', bankName: 'Test Bank' };
      mockRestapi.getAPI.mockReturnValue(of(bankDetailsMock) as any);

      // Act
      component.getBankDetails();

      // Assert
      expect(mockRestapi.getAPI).toHaveBeenCalledWith('admin/account-details?customer_id=123');
      expect(component.bankDetails).toEqual(bankDetailsMock);
    });
  });

  describe('Edge Cases', () => {
    it('should handle error when fetching bank details', () => {
      // Arrange
      mockRestapi.getAPI.mockReturnValue(throwError('Error fetching data') as never);

      // Act
      component.getBankDetails();

      // Assert
      expect(mockRestapi.getAPI).toHaveBeenCalledWith('admin/account-details?customer_id=123');
      expect(component.bankDetails).toEqual([]);
    });

    it('should handle missing customerId gracefully', () => {
      // Arrange
      component.data = {}; // No customerId
      mockRestapi.getAPI.mockReturnValue(of([]) as any);

      // Act
      component.getBankDetails();

      // Assert
      expect(mockRestapi.getAPI).toHaveBeenCalledWith('admin/account-details?customer_id=undefined');
      expect(component.bankDetails).toEqual([]);
    });
  });
});

// End of unit tests for: getBankDetails
