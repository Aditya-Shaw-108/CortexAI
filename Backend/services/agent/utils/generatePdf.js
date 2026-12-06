import  PDFDocument  from 'pdfkit';

export const generatePdf = async(data)=>{
    return new Promise((resolve,reject)=>{
        try{
        const doc = new PDFDocument({
                size: "A4",
                margin: 50
            });

        const chunks = [];

        doc.on('data',chunk => chunks.push(chunk))
        doc.on('end',()=>{
            const output = Buffer.concat(chunks);
            resolve(output);
        })
        doc.on('error',reject)

        doc
        .font("Helvetica-Bold")
        .fontSize(24)
        .text(data.title,{align:'center'})

        doc.moveDown(0.5)

        doc
        .font("Helvetica")
        .fontSize(20)
        .text(data.subtitle,{align:'center'})

        doc.moveDown(2)

        data?.sections?.forEach((section) => {
            doc
            .font("Helvetica-Bold")
            .fontSize(18)
            .text(section.heading)

            doc.moveDown(0.5)

            // section?.points?.forEach((point) => {
                doc
                .fontSize(11)
                .font("Helvetica")
                .list(section?.points ?? [], {
                    bulletIndent: 15,
                    textIndent: 25,
                    paragraphGap: 8
                });
            // });

            doc.moveDown(1.5);
        });

        doc
            .font("Helvetica")
            .fontSize(11)
            .text(`Made by CortexAI`,{align:'center'})

        doc.end()
     
    }catch(err){
       reject(err);
    }
    })
}