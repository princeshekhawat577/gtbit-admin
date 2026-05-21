import jsPDF from "jspdf";

export async function generateReceipt(
  student: any
) {

  const doc =
    new jsPDF();

  // TITLE

  doc.setFontSize(24);

  doc.text(
    "GTBIT BUS SERVICE",
    20,
    20
  );

  doc.setFontSize(16);

  doc.text(
    "Booking Confirmation Receipt",
    20,
    35
  );

  // DETAILS

  doc.setFontSize(13);

  doc.text(
    `Student Name: ${student.full_name}`,
    20,
    55
  );

  doc.text(
    `Token ID: ${student.token_id}`,
    20,
    68
  );

  doc.text(
    `Enrollment: ${student.enrollment_number}`,
    20,
    81
  );

  doc.text(
    `WhatsApp: ${student.whatsapp_number}`,
    20,
    94
  );

  doc.text(
    `Bus Type: Luxury AC`,
    20,
    107
  );

  doc.text(
    `Payment Status: ${student.payment_status}`,
    20,
    120
  );

  // IMAGE HELPER

  async function imageToBase64(
    url: string
  ) {

    const response =
      await fetch(url);

    const blob =
      await response.blob();

    return new Promise<string>(
      (resolve) => {

        const reader =
          new FileReader();

        reader.onloadend =
          () =>
            resolve(
              reader.result as string
            );

        reader.readAsDataURL(
          blob
        );
      }
    );
  }

  // STUDENT PHOTO

  try {

    const studentPhoto =
      await imageToBase64(
        student.student_photo_url
      );

    doc.text(
      "Student Photo",
      20,
      145
    );

    doc.addImage(
      studentPhoto,
      "JPEG",
      20,
      150,
      50,
      50
    );

  } catch (err) {

    console.log(err);
  }

  // ID CARD

  try {

    const idCard =
      await imageToBase64(
        student.id_card_photo_url
      );

    doc.text(
      "ID Card",
      80,
      145
    );

    doc.addImage(
      idCard,
      "JPEG",
      80,
      150,
      50,
      50
    );

  } catch (err) {

    console.log(err);
  }

  // PAYMENT SCREENSHOT

  try {

    const paymentSS =
      await imageToBase64(
        student.payment_screenshot_url
      );

    doc.text(
      "Payment Screenshot",
      140,
      145
    );

    doc.addImage(
      paymentSS,
      "JPEG",
      140,
      150,
      50,
      50
    );

  } catch (err) {

    console.log(err);
  }

  // SAVE

  doc.save(
    `${student.token_id}.pdf`
  );
}