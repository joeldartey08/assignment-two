/**
 * Instruction: Use a for loop or one of the array methods taught in class
 * to iterate through the universityData array and render the content to the DOM
 * using the Document Object Model. Explain in your response which method you
 * chose and why it is the best option for this task.
 */

const universityData = [
  {
    facultyName: "Faculty of Engineering",
    dean: "Dr. Smith",
    departments: [
      {
        departmentName: "Computer Science",
        headOfDepartment: "Dr. Alan",
        students: ["Alice", "Bob", "Charlie"]
      },
      {
        departmentName: "Electrical Engineering",
        headOfDepartment: "Dr. Nikola",
        students: ["David", "Eva"]
      }
    ]
  },
  {
    facultyName: "Faculty of Business",
    dean: "Dr. Johnson",
    departments: [
      {
        departmentName: "Finance",
        headOfDepartment: "Dr. Warren",
        students: ["Frank", "Grace"]
      },
      {
        departmentName: "Marketing",
        headOfDepartment: "Dr. Kotler",
        students: ["Heidi", "Ivan", "Judy"]
      }
    ]
  },
  {
    facultyName: "Faculty of Health Sciences",
    dean: "Dr. Brown",
    departments: [
      {
        departmentName: "Nursing",
        headOfDepartment: "Dr. Laura",
        students: ["Karen", "Leo", "Mina"]
      },
      {
        departmentName: "Public Health",
        headOfDepartment: "Dr. Patel",
        students: ["Nora", "Omar"]
      }
    ]
  }
];
