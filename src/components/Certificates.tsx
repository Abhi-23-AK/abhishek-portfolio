import { Card } from "@/components/ui/card";
import { Award } from "lucide-react";

// Import Certificates
import cert1 from "@/assets/certificates/isro.jpg";
import cert2 from "@/assets/certificates/Dayanad hackthon.jpg";
import cert3 from "@/assets/certificates/yes.jpg";
import cert4 from "@/assets/certificates/RV hackthon.jpg";
import cert5 from "@/assets/certificates/cmrit.jpg";
import cert6 from "@/assets/certificates/power.jpg";
import cert7 from "@/assets/certificates/bgs.jpg";
import cert8 from "@/assets/certificates/google.jpg";

// Email Screenshot
import emailProof from "@/assets/certificates/email.jpg";

// ID Cards
import id1 from "@/assets/certificates/Advaya.jpg";
import id2 from "@/assets/certificates/nid.jpg";

const Certificates = () => {
  const certificateImages = [
    cert1,
    cert2,
    cert3,
    cert4,
    cert5,
    cert6,
    cert7,
    cert8,
  ];

  const idImages = [id1, id2];

  return (
    <section id="certificates" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Certificates & Proof
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            Professional certificates and validation documents
          </p>
        </div>

        {/* Certificates */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-6">
            Certificates
          </h3>

          <div className="grid md:grid-cols-4 gap-6">
            {certificateImages.map((img, index) => (
              <Card
                key={index}
                className="aspect-[4/3] overflow-hidden rounded-xl hover:scale-[1.02] transition-all shadow"
              >
                <img
                  src={img}
                  alt={`Certificate ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </Card>
            ))}
          </div>
        </div>

        {/* Email proof */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-6">
            Email Verification
          </h3>

          <Card className="w-full max-w-3xl mx-auto p-4 bg-secondary/50 card-shadow border-2 border-primary/20">
            <img
              src={emailProof}
              alt="Email proof"
              className="w-full h-full object-cover"
            />
          </Card>
        </div>

        {/* ID Cards */}
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-6">
            ID Cards
          </h3>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {idImages.map((img, index) => (
              <Card
                key={index}

              className="h-[400px] flex items-center justify-center bg-secondary/50 
                 card-shadow border-2 border-primary/20 hover:border-primary 
                 hover:card-shadow-hover transition-all duration-300 cursor-pointer"
    >
                <img
                  src={img}
                  alt={`ID Card ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
