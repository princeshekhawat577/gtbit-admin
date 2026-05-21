import * as XLSX from "xlsx";

export function exportStudents(
  students: any[]
) {

  const formatted =
    students.map((student) => ({

      Name:
        student.full_name,

      Token:
        student.token_id,

      Enrollment:
        student.enrollment_number,

      WhatsApp:
        student.whatsapp_number,

      Payment:
        student.payment_status,

      Seat:
        student.registration_status,

      Created:
        student.created_at,
    }));

  const worksheet =
    XLSX.utils.json_to_sheet(
      formatted
    );

  const workbook =
    XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Students"
  );

  XLSX.writeFile(
    workbook,
    "GTBIT-Students.xlsx"
  );
}