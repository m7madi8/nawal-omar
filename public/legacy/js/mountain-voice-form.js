(function () {
const translations = {
        en: {
          pageTitle: "Nawal's Care",
          pageDescription: "A calm health form for Nawal Yoga — one step at a time.",
          backLink: "← Back to forms",
          formTitle: "Nawal's Care",
          formSubtitle: "A health declaration for Nawal's practices — one step at a time.",
          draftIdle: "Auto-save enabled",
          draftSaved: "Draft saved",
          stepLabel: "Step {current} of {total}",
          step1Title: "1) Personal Information",
          step2Title: "2) Emergency Contact",
          step3Title: "3) Health Status",
          step4Title: "4) Injuries and Fitness",
          step5Title: "5) Mobility and Cardio",
          step6Title: "6) Notes + Consent",
          step7Title: "7) Signature",
          fullName: "Full Name",
          idNumber: "ID Number",
          birthDate: "Date of Birth",
          phone: "Phone",
          email: "Email",
          meetingPoint: "Meeting Point",
          name: "Name",
          relationship: "Relationship",
          chronicQuestion: "Do you have chronic conditions?",
          yes: "Yes",
          no: "No",
          chronicDetails: "If yes, please provide details",
          allergy: "Allergies",
          medications: "Current Medications",
          currentInjuries: "Current Injuries",
          pastFractures: "Previous Fractures",
          surgeries: "Surgeries",
          activityLevel: "Physical Activity Level",
          selectLevel: "Select level",
          low: "Low",
          medium: "Medium",
          high: "High",
          painZones: "Back / Neck / Knee Pain",
          heartIssues: "Heart Issues",
          breathingDizziness: "Breathing Issues / Dizziness",
          notes: "Additional Notes",
          consentInfo: "I confirm the information is accurate",
          consentPhysical: "I understand this practice includes physical activity",
          consentFirstAid: "I consent to first aid if needed",
          consentPhotos: "I agree to photos/video during the gathering",
          signatureMethod: "Signature Method",
          draw: "Draw",
          type: "Type",
          drawHint: "Draw your signature inside the box.",
          clearSignature: "Clear signature",
          typedSignaturePlaceholder: "Type your signature",
          prev: "Back",
          next: "Next",
          submit: "Submit",
          successTitle: "Registration submitted successfully",
          successText: "Thank you. Your details have been saved and we will contact you soon."
        },
        ar: {
          pageTitle: "عناية نوال",
          pageDescription: "استمارة صحية هادئة لنوال يوغا — خطوة بخطوة.",
          backLink: "← العودة للاستمارات",
          formTitle: "عناية نوال",
          formSubtitle: "إقرار صحي لممارسات نوال — خطوة بخطوة.",
          draftIdle: "يتم الحفظ تلقائيًا",
          draftSaved: "تم حفظ المسودة",
          stepLabel: "الخطوة {current} من {total}",
          step1Title: "1) المعلومات الشخصية",
          step2Title: "2) جهة الطوارئ",
          step3Title: "3) الحالة الصحية",
          step4Title: "4) الإصابات واللياقة",
          step5Title: "5) الجهاز الحركي والقلب",
          step6Title: "6) ملاحظات + إقرار",
          step7Title: "7) التوقيع",
          fullName: "الاسم الكامل",
          idNumber: "رقم الهوية",
          birthDate: "تاريخ الميلاد",
          phone: "الهاتف",
          email: "البريد الإلكتروني",
          meetingPoint: "نقطة اللقاء",
          name: "الاسم",
          relationship: "صلة القرابة",
          chronicQuestion: "هل لديك أمراض مزمنة؟",
          yes: "نعم",
          no: "لا",
          chronicDetails: "إذا كانت الإجابة نعم، اذكري التفاصيل",
          allergy: "حساسية",
          medications: "أدوية حالية",
          currentInjuries: "إصابات حالية",
          pastFractures: "كسور سابقة",
          surgeries: "عمليات جراحية",
          activityLevel: "مستوى النشاط الرياضي",
          selectLevel: "اختاري المستوى",
          low: "منخفض",
          medium: "متوسط",
          high: "عالٍ",
          painZones: "ألم ظهر / رقبة / ركب",
          heartIssues: "مشاكل قلب",
          breathingDizziness: "تنفس / دوخة",
          notes: "ملاحظات إضافية",
          consentInfo: "أقر بصحة المعلومات",
          consentPhysical: "أدرك أن الممارسة تتضمن نشاطاً بدنياً",
          consentFirstAid: "أوافق على الإسعافات الأولية عند الحاجة",
          consentPhotos: "أوافق على التصوير أثناء اللقاء",
          signatureMethod: "طريقة التوقيع",
          draw: "رسم",
          type: "كتابة",
          drawHint: "ارسمي توقيعك داخل المساحة.",
          clearSignature: "مسح التوقيع",
          typedSignaturePlaceholder: "اكتبي توقيعك هنا",
          prev: "رجوع",
          next: "التالي",
          submit: "إرسال",
          successTitle: "تم إرسال التسجيل بنجاح",
          successText: "شكرًا لك. تم حفظ بياناتك وسنتواصل معك قريبًا."
        }
      };

      const form = document.getElementById("retreatForm");
      const steps = Array.from(document.querySelectorAll(".step-panel"));
      const progressFill = document.getElementById("progressFill");
      const progressText = document.getElementById("progressText");
      const progressPercent = document.getElementById("progressPercent");
      const prevBtn = document.getElementById("prevBtn");
      const nextBtn = document.getElementById("nextBtn");
      const submitBtn = document.getElementById("submitBtn");
      const draftStatus = document.getElementById("draftStatus");
      const successState = document.getElementById("successState");
      const chronicDetailsWrap = document.getElementById("chronicDetailsWrap");
      const chronicDetails = document.getElementById("chronicDetails");
      const drawWrap = document.getElementById("drawWrap");
      const typeWrap = document.getElementById("typeWrap");
      const typedSignature = document.getElementById("typedSignature");
      const signatureCanvas = document.getElementById("signatureCanvas");
      const clearSign = document.getElementById("clearSign");
      const signModeButtons = document.querySelectorAll("[data-sign-mode]");
      const storageKey = "mountain-voice-retreat-draft";

      let currentStep = 1;
      let signMode = "type";
      let drawing = false;
      let hasDrawn = false;
      let currentLang = "en";
      let canDraw = false;

      async function submitViaApi() {
        const now = new Date();
        const payload = {
          id: "req-" + now.getTime(),
          source: "mountain-voice-registration",
          retreatType: "Nawal's Care",
          submittedAt: now.toISOString(),
          fullName: (form.fullName && form.fullName.value || "").trim(),
          phone: (form.phone && form.phone.value || "").trim(),
          age: "",
          city: "",
          reason: (form.notes && form.notes.value || "").trim(),
          expectation: "",
          yogaExperience: (form.activityLevel && form.activityLevel.value || "").trim(),
          healthStatus: (form.querySelector("input[name='chronic']:checked") || {}).value || "",
          healthDetails: (form.chronicDetails && form.chronicDetails.value || "").trim(),
          activities: [],
          freeNote: [
            "ID: " + ((form.idNumber && form.idNumber.value) || "-"),
            "Birth Date: " + ((form.birthDate && form.birthDate.value) || "-"),
            "Emergency: " + ((form.emergencyName && form.emergencyName.value) || "-") + " / " + ((form.emergencyPhone && form.emergencyPhone.value) || "-") + " / " + ((form.relation && form.relation.value) || "-"),
            "Allergy: " + ((form.allergy && form.allergy.value) || "-"),
            "Medications: " + ((form.medications && form.medications.value) || "-"),
            "Current Injuries: " + ((form.currentInjuries && form.currentInjuries.value) || "-"),
            "Past Fractures: " + ((form.pastFractures && form.pastFractures.value) || "-"),
            "Surgeries: " + ((form.surgeries && form.surgeries.value) || "-"),
            "Pain Zones: " + ((form.painZones && form.painZones.value) || "-"),
            "Heart Issues: " + ((form.heartIssues && form.heartIssues.value) || "-"),
            "Breathing / Dizziness: " + ((form.breathingDizziness && form.breathingDizziness.value) || "-"),
            "Signature Mode: " + signMode,
            "Typed Signature: " + (typedSignature.value.trim() || "-")
          ].join("\n"),
          status: "pending",
          createdAt: now.toISOString()
        };

        const response = await fetch("/api/retreat-request", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });

        return response.ok;
      }

      function t(key) {
        return (translations[currentLang] && translations[currentLang][key]) || (translations.en && translations.en[key]) || key;
      }

      function applyLanguage(lang) {
        currentLang = lang === "ar" ? "ar" : "en";
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
        localStorage.setItem("nawal-lang", currentLang);

        document.title = t("pageTitle");
        const desc = document.querySelector('meta[name="description"]');
        if (desc) desc.setAttribute("content", t("pageDescription"));

        document.querySelectorAll("[data-t]").forEach((el) => {
          const key = el.getAttribute("data-t");
          el.textContent = t(key);
        });
        document.querySelectorAll("[data-t-placeholder]").forEach((el) => {
          const key = el.getAttribute("data-t-placeholder");
          el.setAttribute("placeholder", t(key));
        });
        updateProgress();
      }

      function resizeCanvas() {
        const ratio = Math.max(window.devicePixelRatio || 1, 1);
        const rect = signatureCanvas.getBoundingClientRect();
        signatureCanvas.width = rect.width * ratio;
        signatureCanvas.height = rect.height * ratio;
        const ctx = signatureCanvas.getContext("2d");
        ctx.scale(ratio, ratio);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#5b4336";
      }

      function drawStart(e) {
        drawing = true;
        const p = getPoint(e);
        const ctx = signatureCanvas.getContext("2d");
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
      }

      function drawMove(e) {
        if (!drawing) return;
        const p = getPoint(e);
        const ctx = signatureCanvas.getContext("2d");
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        hasDrawn = true;
      }

      function drawEnd() {
        drawing = false;
      }

      function getPoint(e) {
        const rect = signatureCanvas.getBoundingClientRect();
        const source = e.touches ? e.touches[0] : e;
        return { x: source.clientX - rect.left, y: source.clientY - rect.top };
      }

      function setSignMode(mode) {
        if (mode === "draw" && !canDraw) mode = "type";
        signMode = mode;
        signModeButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.signMode === mode));
        drawWrap.style.display = mode === "draw" ? "block" : "none";
        typeWrap.style.display = mode === "type" ? "block" : "none";
        updateNextState();
      }

      function getStepElement(stepNumber) {
        return steps.find((step) => Number(step.dataset.step) === stepNumber);
      }

      function updateProgress() {
        const total = steps.length;
        const percent = Math.round((currentStep / total) * 100);
        progressText.textContent = t("stepLabel").replace("{current}", String(currentStep)).replace("{total}", String(total));
        progressPercent.textContent = percent + "%";
        progressFill.style.width = percent + "%";
      }

      function autofocusStep(stepEl) {
        const first = stepEl.querySelector("input, select, textarea, button");
        if (first) first.focus({ preventScroll: true });
      }

      function validateStep(stepNumber, withShake) {
        const stepEl = getStepElement(stepNumber);
        const inputs = Array.from(stepEl.querySelectorAll("input, textarea, select"));
        let valid = true;

        inputs.forEach((input) => {
          input.classList.remove("error", "shake");

          if (input.name === "chronicDetails") {
            if (chronicDetailsWrap.style.display !== "none" && !input.value.trim()) {
              valid = false;
              markInvalid(input, withShake);
            }
            return;
          }

          if (input.type === "radio") {
            if (input.required) {
              const group = form.querySelectorAll("input[name='" + input.name + "']");
              const checked = Array.from(group).some((r) => r.checked);
              if (!checked) {
                valid = false;
                if (withShake) {
                  const firstRadio = group[0];
                  const groupCard = firstRadio.closest(".radio-group");
                  if (groupCard) {
                    groupCard.classList.add("shake");
                    setTimeout(() => groupCard.classList.remove("shake"), 360);
                  }
                }
              }
            }
            return;
          }

          if (input.type === "checkbox") {
            if (input.required && !input.checked) {
              valid = false;
              markInvalid(input, withShake);
            }
            return;
          }

          if (input.required && !input.value.trim()) {
            valid = false;
            markInvalid(input, withShake);
          }
        });

        if (stepNumber === 7) {
          const signatureValid = signMode === "draw" ? hasDrawn : typedSignature.value.trim().length > 1;
          if (!signatureValid) {
            valid = false;
            const target = signMode === "draw" ? signatureCanvas : typedSignature;
            markInvalid(target, withShake);
          }
        }

        if (!valid && withShake && "vibrate" in navigator) {
          navigator.vibrate(35);
        }

        return valid;
      }

      function markInvalid(input, withShake) {
        input.classList.add("error");
        if (withShake) {
          input.classList.add("shake");
          setTimeout(() => input.classList.remove("shake"), 360);
        }
      }

      function updateNextState() {
        const valid = validateStep(currentStep, false);
        nextBtn.disabled = !valid;
        submitBtn.disabled = !valid;
      }

      function switchStep(nextStep) {
        if (nextStep < 1 || nextStep > steps.length || nextStep === currentStep) return;
        const currentEl = getStepElement(currentStep);
        const nextEl = getStepElement(nextStep);

        currentEl.classList.remove("active");
        currentEl.classList.add("leaving");

        setTimeout(() => {
          currentEl.classList.remove("leaving");
          nextEl.classList.add("active");
          currentStep = nextStep;
          updateProgress();
          updateButtons();
          updateNextState();
          saveDraft();
          window.scrollTo({ top: 0, behavior: "smooth" });
          setTimeout(() => autofocusStep(nextEl), 120);
        }, 340);
      }

      function updateButtons() {
        prevBtn.style.visibility = currentStep === 1 ? "hidden" : "visible";
        const isLast = currentStep === steps.length;
        nextBtn.style.display = isLast ? "none" : "inline-block";
        submitBtn.style.display = isLast ? "inline-block" : "none";
      }

      function saveDraft() {
        const data = {};
        Array.from(form.elements).forEach((el) => {
          if (!el.name) return;
          if (el.type === "checkbox") data[el.name] = el.checked;
          else if (el.type === "radio") {
            if (el.checked) data[el.name] = el.value;
          } else data[el.name] = el.value;
        });
        data.__step = currentStep;
        data.__signMode = signMode;
        data.__hasDrawn = hasDrawn;
        localStorage.setItem(storageKey, JSON.stringify(data));
        draftStatus.textContent = t("draftSaved");
        setTimeout(() => { draftStatus.textContent = t("draftIdle"); }, 1200);
      }

      function loadDraft() {
        const raw = localStorage.getItem(storageKey);
        if (!raw) return;
        try {
          const data = JSON.parse(raw);
          Array.from(form.elements).forEach((el) => {
            if (!el.name || !(el.name in data)) return;
            if (el.type === "checkbox") el.checked = Boolean(data[el.name]);
            else if (el.type === "radio") el.checked = data[el.name] === el.value;
            else el.value = data[el.name] || "";
          });
          setSignMode(data.__signMode || "type");
          hasDrawn = Boolean(data.__hasDrawn);
          const step = Number(data.__step || 1);
          getStepElement(currentStep).classList.remove("active");
          currentStep = Math.max(1, Math.min(steps.length, step));
          getStepElement(currentStep).classList.add("active");
        } catch (_err) {}
      }

      form.addEventListener("input", () => {
        const chronicAnswer = form.querySelector("input[name='chronic']:checked");
        const chronicYes = chronicAnswer && chronicAnswer.value === "yes";
        chronicDetailsWrap.style.display = chronicYes ? "block" : "none";
        if (!chronicYes) chronicDetails.value = "";
        updateNextState();
        saveDraft();
      });

      nextBtn.addEventListener("click", () => {
        if (!validateStep(currentStep, true)) return;
        switchStep(currentStep + 1);
      });

      prevBtn.addEventListener("click", () => switchStep(currentStep - 1));

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!validateStep(currentStep, true)) return;
        submitBtn.disabled = true;
        try {
          const sent = await submitViaApi();
          if (!sent) {
            alert(currentLang === "ar" ? "تعذّر إرسال الاستمارة. حاولي مرة أخرى." : "Failed to send form. Please try again.");
            return;
          }
          form.style.display = "none";
          successState.classList.add("visible");
          if (window.nawalThankYou) window.nawalThankYou.show({ name: (form.fullName && form.fullName.value) || "" });
          localStorage.removeItem(storageKey);
        } catch (_err) {
          alert(currentLang === "ar" ? "تعذّر إرسال الاستمارة. حاولي مرة أخرى." : "Failed to send form. Please try again.");
        } finally {
          submitBtn.disabled = false;
        }
      });

      signModeButtons.forEach((btn) => {
        btn.addEventListener("click", () => setSignMode(btn.dataset.signMode));
      });
      clearSign.addEventListener("click", () => {
        const ctx = signatureCanvas.getContext("2d");
        ctx.clearRect(0, 0, signatureCanvas.width, signatureCanvas.height);
        hasDrawn = false;
        updateNextState();
        saveDraft();
      });

      signatureCanvas.addEventListener("mousedown", drawStart);
      signatureCanvas.addEventListener("mousemove", drawMove);
      window.addEventListener("mouseup", drawEnd);
      signatureCanvas.addEventListener("touchstart", drawStart, { passive: true });
      signatureCanvas.addEventListener("touchmove", drawMove, { passive: true });
      window.addEventListener("touchend", drawEnd, { passive: true });

      window.addEventListener("resize", resizeCanvas);

      canDraw = Boolean(signatureCanvas.getContext) && ("PointerEvent" in window || "ontouchstart" in window || "onmousedown" in window);
      if (canDraw) {
        resizeCanvas();
      } else {
        const drawBtn = document.querySelector('[data-sign-mode="draw"]');
        if (drawBtn) drawBtn.style.display = "none";
        drawWrap.style.display = "none";
      }
      applyLanguage(localStorage.getItem("nawal-lang") || "en");
      loadDraft();
      setSignMode(signMode);
      updateProgress();
      updateButtons();
      updateNextState();
      const chronicAnswer = form.querySelector("input[name='chronic']:checked");
      chronicDetailsWrap.style.display = chronicAnswer && chronicAnswer.value === "yes" ? "block" : "none";
      autofocusStep(getStepElement(currentStep));
})();
