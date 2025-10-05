'use client';
import { Bot } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="footer" className="border-t">
      <div className="container py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <Link href="/" className="flex items-center space-x-2">
              <Bot className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">Healthcare AI Model Validator</span>
            </Link>
            <p className="mt-4 text-muted-foreground">
              Validating the future of healthcare, one model at a time.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold">Platform</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link
                    href="#workflow"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Workflow
                  </Link>
                </li>
                <li>
                  <Link
                    href="#metrics"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Metrics
                  </Link>
                </li>
                <li>
                  <Link
                    href="#medgemma"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    MedGemma
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Company</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Legal</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          © {year} Healthcare AI Model Validator. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
