import loginPage from "../support/pageObjects/loginPage";
import directoryPage from "../support/pageObjects/directoryPage";
import testData from "../fixtures/testData.json";

describe ('OrangeHRM Directory Feature',() => {

    beforeEach(() => {
    loginPage.visit();   
    loginPage.inputUsername(testData.validUsername);
    loginPage.inputPassword(testData.validPassword);
    loginPage.interceptActionSummary();
    loginPage.clickLoginButton();

    loginPage.waitActionSummary();
    loginPage.assertionLogin();
    });

    it('TC_DIR_001 - Verify Directory Page', () => {
      directoryPage.interceptDirectory();
      directoryPage.visitDirectory();
      directoryPage.waitForDirectory();
      directoryPage.assertionDirectoryPage();
  });

    it('TC_DIR_002 - Search employee by valid name', () => {
      directoryPage.interceptDirectory();
      directoryPage.visitDirectory();
      directoryPage.waitForDirectory();
      directoryPage.clickSearch();
      directoryPage.waitForDirectory();
      directoryPage.employeeNameInput('Manda User');
      directoryPage.assertionEmployeeFound('Manda User');        
  });

    it('TC_DIR_003 - Filter employee by Job Title ', () => {
      directoryPage.interceptDirectory();
      directoryPage.visitDirectory();
      directoryPage.waitForDirectory();
      directoryPage.filterByJobTitle('HR Manager')
      directoryPage.clickSearch();
      directoryPage.waitForDirectory();
      directoryPage.assertionEmployeeFoundByJob('HR Manager');
      directoryPage.assertioncardFoundByJob('HR Manager');        
  });

    it('TC_DIR_004 - Search employee by Location ', () => {
      directoryPage.interceptDirectory();
      directoryPage.visitDirectory();
      directoryPage.waitForDirectory();
      directoryPage.filterByLocation('Texas R&D')
      directoryPage.clickSearch();
      directoryPage.waitForDirectory();
      directoryPage.assertionEmployeeFoundByLocation('Texas R&D');
      directoryPage.assertioncardFoundByLocation('Texas R&D');        
  }); 

    it('TC_DIR_005 - Search employee by valid name and location', () => {
     directoryPage.interceptDirectory();
      directoryPage.visitDirectory();
      directoryPage.waitForDirectory();
      directoryPage.filterByLocation('Texas R&D')
      directoryPage.clickSearch();
      directoryPage.waitForDirectory();
      directoryPage.employeeNameInput('Manda User');
      directoryPage.assertionEmployeeFound('Manda User');  
      directoryPage.assertionEmployeeFoundByLocation('Texas R&D');
      directoryPage.assertioncardFoundByLocation('Texas R&D');        
  });

    it('TC_DIR_006 - Verify that the system can search for employees with 1 char', () => {
      directoryPage.interceptDirectory();
      directoryPage.visitDirectory();
      directoryPage.waitForDirectory();
      directoryPage.clickSearch();
      directoryPage.waitForDirectory();
      directoryPage.employeeNameInput('A');
      directoryPage.assertionEmployeeFound('abdo aly', 'A8DCo 4Ys 010Z');               
  }); 

   it('TC_DIR_007 - Verify that the system can search for employees with 3 char', () => {
      directoryPage.interceptDirectory();
      directoryPage.visitDirectory();
      directoryPage.waitForDirectory();
      directoryPage.clickSearch();
      directoryPage.waitForDirectory();
      directoryPage.employeeNameInput('Man');
      directoryPage.assertionEmployeeFound('Manda User');
});

 it('TC_DIR_008 - Search employee by valid name and job title', () => {
      directoryPage.interceptDirectory();
      directoryPage.visitDirectory();
      directoryPage.waitForDirectory();
      directoryPage.filterByJobTitle('HR Manager')
      directoryPage.clickSearch();
      directoryPage.waitForDirectory();
      directoryPage.employeeNameInput('Manda User');
      directoryPage.assertionEmployeeFound('Manda User');  
      directoryPage.assertionEmployeeFoundByJob('HR Manager');
      directoryPage.assertioncardFoundByJob('HR Manager');       
});

it('TC_DIR_009 - Search employee by job title and location', () => {
      directoryPage.interceptDirectory();
      directoryPage.visitDirectory();
      directoryPage.waitForDirectory();
      directoryPage.filterByJobTitle('HR Manager')
      directoryPage.clickSearch();
      directoryPage.waitForDirectory();
      directoryPage.filterByLocation('Texas R&D');
      directoryPage.assertionEmployeeFoundByJob('HR Manager');  
      directoryPage.assertioncardFoundByJob('HR Manager')
      directoryPage.assertionEmployeeFoundByLocation('Texas R&D');
      directoryPage.assertioncardFoundByLocation('Texas R&D');       
});

it('TC_DIR_010 - Search employee by name, job title and location', () => {
      directoryPage.interceptDirectory();
      directoryPage.visitDirectory();
      directoryPage.waitForDirectory();
      directoryPage.filterByJobTitle('HR Manager')
      directoryPage.clickSearch();
      directoryPage.waitForDirectory();
      directoryPage.employeeNameInput('Manda User');
      directoryPage.filterByLocation('Texas R&D');
      directoryPage.assertionEmployeeFound('Manda User');
      directoryPage.assertionEmployeeFoundByJob('HR Manager');  
      directoryPage.assertioncardFoundByJob('HR Manager')
      directoryPage.assertionEmployeeFoundByLocation('Texas R&D');
      directoryPage.assertioncardFoundByLocation('Texas R&D');       
});
})