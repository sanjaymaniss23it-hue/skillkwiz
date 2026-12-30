"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, Download } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";

function ServicesContent() {
  const searchParams = useSearchParams();

  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(
    null
  );

  // Registration success states
  const [employeeRegistrationSuccess, setEmployeeRegistrationSuccess] =
    useState(false);
  const [employerRegistrationSuccess, setEmployerRegistrationSuccess] =
    useState(false);

  // Screen states
  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  useEffect(() => {
    if (searchParams.get("mode") === "signup") {
      setIsLoggedIn(true);
      setUserType("employee");
      setEmployeeScreen("registration");
    }
  }, [searchParams]);

  // Handle login
  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);
    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  // Handle Sign Up switcher directly from LoginForm
  const handleSignUp = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);
    if (type === "employer") {
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  const handleBackToLogin = () => {
    setIsLoggedIn(false);
    setUserType(null);
    setEmployeeRegistrationSuccess(false);
    setEmployerRegistrationSuccess(false);
  };

  // Handle employee registration completion
  const handleEmployeeRegistrationComplete = () => {
    setEmployeeRegistrationSuccess(true);
  };

  // Handle employer registration completion
  const handleEmployerRegistrationComplete = () => {
    setEmployerRegistrationSuccess(true);
  };

  // Continue after employee registration success
  const continueToEmployeeAssessment = () => {
    setEmployeeRegistrationSuccess(false);
    setEmployeeScreen("assessment");
  };

  // Continue after employer registration success
  const continueToEmployerProfile = () => {
    setEmployerRegistrationSuccess(false);
    setEmployerScreen("profile");
  };

  return (
    <div className="min-h-[calc(100vh-140px)] bg-[#050e2d] relative overflow-x-hidden">
      {/* Background image (fixed path!) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <Image
          src="/images/servicespage/services-bg.png"
          alt="Services background"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-90"
        />
      </div>

      <div className="relative z-10 py-8 md:py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Quick Sample Report Download Bar */}
          <div className="flex justify-end mb-4">
            <a
              href="/sample-report.pdf"
              download="SkillKwiz-Sample-Report.pdf"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#c3dfff] hover:text-white underline underline-offset-4 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Sample Report
            </a>
          </div>

          {!isLoggedIn ? (
            // Login Form with Sign Up switcher
            <div className="bg-gradient-to-r from-[#3a4a7b]/95 to-[#6d7da1]/95 rounded-xl p-6 sm:p-8 backdrop-blur-sm max-w-md mx-auto shadow-xl">
              <LoginForm onLogin={handleLogin} onSignUp={handleSignUp} />
            </div>
          ) : (
            // Logged in content
            <>
              {/* Back button */}
              <button
                type="button"
                onClick={() => {
                  if (
                    userType === "employee" &&
                    employeeScreen === "assessment"
                  ) {
                    setEmployeeScreen("registration");
                  } else {
                    handleBackToLogin();
                  }
                }}
                className="inline-flex items-center gap-1 text-white/90 hover:text-white mb-4 text-sm font-medium transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                {userType === "employee" && employeeScreen === "assessment"
                  ? "Back to Registration"
                  : "Back to Login"}
              </button>

              {/* Content Panel */}
              {userType === "employee" ? (
                <div className="bg-gradient-to-r from-[#3a4a7b]/95 to-[#6d7da1]/95 rounded-xl p-6 sm:p-8 backdrop-blur-sm shadow-xl">
                  {employeeScreen === "registration" ? (
                    <EmployeeRegistration
                      onNext={handleEmployeeRegistrationComplete}
                      onBackToLogin={handleBackToLogin}
                    />
                  ) : (
                    <ScheduleAssessment />
                  )}
                </div>
              ) : (
                <>
                  {employerScreen === "registration" ? (
                    <div className="bg-gradient-to-r from-[#3a4a7b]/95 to-[#6d7da1]/95 rounded-xl p-6 sm:p-8 backdrop-blur-sm shadow-xl">
                      <EmployerRegistration
                        onSubmit={handleEmployerRegistrationComplete}
                        onBackToLogin={handleBackToLogin}
                      />
                    </div>
                  ) : (
                    <>
                      {/* Employer Navigation Tabs */}
                      <div className="bg-[#b8bdc7] rounded-lg mb-4 p-1">
                        <div className="grid grid-cols-3 gap-1">
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("profile")}
                            className={`py-2.5 px-3 text-center text-sm sm:text-base font-medium rounded-md transition-colors ${
                              employerScreen === "profile"
                                ? "bg-[#2d5184] text-white shadow-sm"
                                : "text-[#050e2d] hover:bg-white/40"
                            }`}
                          >
                            Profile
                          </button>
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("assessment")}
                            className={`py-2.5 px-3 text-center text-sm sm:text-base font-medium rounded-md transition-colors ${
                              employerScreen === "assessment"
                                ? "bg-[#2d5184] text-white shadow-sm"
                                : "text-[#050e2d] hover:bg-white/40"
                            }`}
                          >
                            Assessment Request
                          </button>
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("candidates")}
                            className={`py-2.5 px-3 text-center text-sm sm:text-base font-medium rounded-md transition-colors ${
                              employerScreen === "candidates"
                                ? "bg-[#2d5184] text-white shadow-sm"
                                : "text-[#050e2d] hover:bg-white/40"
                            }`}
                          >
                            Candidate List
                          </button>
                        </div>
                      </div>

                      {/* Employer Content */}
                      <div className="bg-gradient-to-r from-[#3a4a7b]/95 to-[#6d7da1]/95 rounded-xl p-6 sm:p-8 backdrop-blur-sm shadow-xl">
                        {employerScreen === "profile" && <EmployerProfile />}
                        {employerScreen === "assessment" && (
                          <EmployerAssessmentRequest />
                        )}
                        {employerScreen === "candidates" && (
                          <EmployerCandidateList />
                        )}
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Thank You Modals rendered via Portal above all page elements */}
      <SuccessMessage
        isOpen={employeeRegistrationSuccess}
        title="Thank You! Registration Successful"
        message="Your employee account has been created successfully. You can now proceed to schedule your assessment."
        buttonText="Continue to Assessment"
        onContinue={continueToEmployeeAssessment}
        onClose={() => setEmployeeRegistrationSuccess(false)}
      />

      <SuccessMessage
        isOpen={employerRegistrationSuccess}
        title="Thank You! Registration Successful"
        message="Your employer account has been created successfully. You can now access all employer features."
        buttonText="Continue to Profile"
        onContinue={continueToEmployerProfile}
        onClose={() => setEmployerRegistrationSuccess(false)}
      />
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-[#050e2d] flex items-center justify-center text-white">
          Loading services...
        </div>
      }
    >
      <ServicesContent />
    </Suspense>
  );
}
