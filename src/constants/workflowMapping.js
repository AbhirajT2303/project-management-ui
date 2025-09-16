import { TASK_ACTIONS, TASK_STATUS } from "./taskConstants";

export const WORKFLOW_TRANSITIONS = {
  [TASK_STATUS.NEW]: {
    [TASK_ACTIONS.ASSIGN_TO_TEAM]: TASK_STATUS.ASSIGNED,
    [TASK_ACTIONS.ADD_DETAILS]: TASK_STATUS.REJECTED,
  },
  [TASK_STATUS.ASSIGNED]: {
    [TASK_ACTIONS.START_WORKING]: TASK_STATUS.IN_PROGRESS,
    [TASK_ACTIONS.DELEGATE]: TASK_STATUS.ON_HOLD,
    [TASK_ACTIONS.REQUEST_INFO]: TASK_STATUS.REJECTED,
  },
  [TASK_STATUS.IN_PROGRESS]: {
    [TASK_ACTIONS.UPDATE_PROGRESS]: TASK_STATUS.FOLLOW_UP,
    [TASK_ACTIONS.COLLABORATE]: TASK_STATUS.COMPLETED,
    [TASK_ACTIONS.BLOCKED]: TASK_STATUS.ON_HOLD,
  },
  [TASK_STATUS.FOLLOW_UP]: {
    [TASK_ACTIONS.REQUEST_UPDATE]: TASK_STATUS.IN_PROGRESS,
    [TASK_ACTIONS.ESCALATE]: TASK_STATUS.ON_HOLD,
    [TASK_ACTIONS.SEND_REMINDER]: TASK_STATUS.COMPLETED,
  },
  [TASK_STATUS.ON_HOLD]: {
    [TASK_ACTIONS.RESUME]: TASK_STATUS.IN_PROGRESS,
    [TASK_ACTIONS.REASSIGN]: TASK_STATUS.ASSIGNED,
    [TASK_ACTIONS.CANCEL]: TASK_STATUS.REJECTED,
  },
  [TASK_STATUS.COMPLETED]: {
    [TASK_ACTIONS.CLOSE_TASK]: TASK_STATUS.COMPLETED,
    [TASK_ACTIONS.ARCHIVE]: TASK_STATUS.COMPLETED,
  },
  [TASK_STATUS.REJECTED]: {
    [TASK_ACTIONS.CANCEL_TASK]: TASK_STATUS.REJECTED,
    [TASK_ACTIONS.PROVIDE_REASON]: TASK_STATUS.REJECTED,
  },
};

export const FINAL_STATES = [TASK_STATUS.COMPLETED, TASK_STATUS.REJECTED];

export const getAvailableActions = (currentStatus) => {
  if (!currentStatus || FINAL_STATES.includes(currentStatus)) {
    return [];
  }

  const transitions = WORKFLOW_TRANSITIONS[currentStatus];
  return transitions ? Object.keys(transitions) : [];
};

export const getNextStatus = (currentStatus, action) => {
  const transitions = WORKFLOW_TRANSITIONS[currentStatus];
  return transitions ? transitions[action] : null;
};

export const isValidAction = (currentStatus, action) => {
  const availableActions = getAvailableActions(currentStatus);
  return availableActions.includes(action);
};
