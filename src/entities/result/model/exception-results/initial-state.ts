import { ExceptionResult, ExceptionResultDetails } from '@/entities/result/types/exception-results';

export type ExceptionResultsInitialState = {
  exceptionResults: ExceptionResult[];
  exceptionResultDetails: ExceptionResultDetails;
};

export const INITIAL_EXCEPTION_RESULTS: ExceptionResultsInitialState = {
  exceptionResults: [],
  exceptionResultDetails: {
    id: 0,
    message: '',
    details: '',
    numberOfExceptions: 0
  }
};
