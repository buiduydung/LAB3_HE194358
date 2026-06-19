export const ACTIONS = {
  ADD_STUDENT: "ADD_STUDENT",
  DELETE_STUDENT: "DELETE_STUDENT",
  UPDATE_STUDENT: "UPDATE_STUDENT",
};

export const INITIAL_STUDENTS = [
  {
    id: "HE194358",
    name: "Bui Duy Dung",
    age: 18,
    major: "Information Technology",
  },
  {
    id: "HE196869",
    name: "Nguyen Vu Minh",
    age: 20,
    major: "Business Administration",
  },
  {
    id: "HE192345",
    name: "Pham Anh Thu",
    age: 20,
    major: "Marketing",
  },
];

export const MAJOR_OPTIONS = [
  "Information Technology",
  "Business Administration",
  "Marketing",
  "Software Engineering",
];

export function studentReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_STUDENT:
      return [...state, action.payload];

    case ACTIONS.DELETE_STUDENT:
      return state.filter((student) => student.id !== action.payload);

    case ACTIONS.UPDATE_STUDENT:
      return state.map((student) =>
        student.id === action.payload.id ? action.payload : student,
      );

    default:
      return state;
  }
}
