import { TextBoxFormData } from '../pages/TextBoxPage';
import { TableRecord } from '../pages/WebTablesPage';

export const textBoxUser: TextBoxFormData = {
  fullName: 'Alex Tester',
  email: 'alex.tester@example.com',
  currentAddress: 'Moscow, Tverskaya 1',
  permanentAddress: 'Saint Petersburg, Nevsky 10',
};

export const tableRecord: TableRecord = {
  firstName: 'Ivan',
  lastName: 'Petrov',
  email: 'ivan.petrov@demoqa.test',
  age: '28',
  salary: '120000',
  department: 'QA',
};

export const checkboxLabels = {
  documents: 'Documents',
  downloads: 'Downloads',
  wordFile: 'Word File.doc',
  excelFile: 'Excel File.doc',
} as const;