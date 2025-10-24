export const PROJECT_STATUS = {
  NOT_STARTED: 'NOT_STARTED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
};

export const STATUS_LABELS = {
  [PROJECT_STATUS.NOT_STARTED]: 'Not Started',
  [PROJECT_STATUS.IN_PROGRESS]: 'In Progress',
  [PROJECT_STATUS.COMPLETED]: 'Completed',
};

export const STATUS_COLORS = {
  [PROJECT_STATUS.NOT_STARTED]: 'bg-gray-100 text-gray-800 border-gray-300',
  [PROJECT_STATUS.IN_PROGRESS]: 'bg-blue-100 text-blue-800 border-blue-300',
  [PROJECT_STATUS.COMPLETED]: 'bg-green-100 text-green-800 border-green-300',
};
