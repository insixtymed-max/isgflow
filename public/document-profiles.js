export const DOCUMENT_PROFILES = {
  "risk_assessment": {
    "label": "Risk Değerlendirmesi",
    "formCode": "İSG-RD",
    "purpose": "İşyerindeki tehlikeleri sistematik biçimde tanımlamak, riskleri analiz etmek ve kontrol tedbirlerini izlemek.",
    "mandatorySections": [
      "Amaç ve kapsam",
      "Risk değerlendirmesi ekibi",
      "İşyeri ve faaliyetlerin tanımı",
      "Tehlike kaynakları ve tehlikeler",
      "Riskler ve etkilenenler",
      "Kullanılan yöntem ve analiz sonuçları",
      "Mevcut ve ilave kontrol tedbirleri",
      "Sorumlular, terminler ve artık risk",
      "İzleme, gözden geçirme ve yenileme"
    ],
    "signatureRoles": [
      "Risk Değerlendirmesi Ekibi",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "optional",
    "showRisk": true,
    "fields": [
      {
        "key": "assessmentScope",
        "label": "Değerlendirmenin kapsamı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Bina, bölüm, faaliyet ve çalışan grupları",
        "full": true
      },
      {
        "key": "assessmentTeam",
        "label": "Risk değerlendirmesi ekibi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Ad-soyad, görev/unvan ve ekipteki rol; her kişi ayrı satır",
        "full": true
      },
      {
        "key": "activities",
        "label": "Yürütülen faaliyetler ve iş akışı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "hazardSources",
        "label": "Bilinen tehlike kaynakları ve geçmiş kayıtlar",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "placeholder": "Makine, kimyasal, ortam, iş kazaları, ramak kala, ölçümler…",
        "full": true
      },
      {
        "key": "exposedGroups",
        "label": "Etkilenebilecek kişiler ve özel politika gerektiren gruplar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "assessmentMethod",
        "label": "Kullanılacak risk yöntemi",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Fine–Kinney",
          "5×5 L Tipi Matris",
          "3T",
          "HAZOP / ekip çalışması",
          "Diğer"
        ]
      },
      {
        "key": "renewalReason",
        "label": "Hazırlama / yenileme nedeni",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "İlk hazırlama",
          "Periyodik yenileme",
          "Taşınma / bina değişikliği",
          "Teknoloji / ekipman değişikliği",
          "İş kazası / ramak kala sonrası",
          "Mevzuat veya çalışma koşulu değişikliği",
          "Diğer"
        ]
      },
      {
        "key": "existingControls",
        "label": "Mevcut kontrol tedbirleri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "actionOwners",
        "label": "Tedbirlerin uygulanmasından sorumlu birimler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "reviewPlan",
        "label": "İzleme ve gözden geçirme planı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Kontrol sıklığı, yenileme tarihi ve tetikleyici olaylar",
        "full": true
      }
    ],
    "sourceBasis": "İş Sağlığı ve Güvenliği Risk Değerlendirmesi Yönetmeliği Madde 11",
    "classification": "Mevzuatta asgari içeriği belirlenmiş belge"
  },
  "dof": {
    "label": "Düzeltici ve Önleyici Faaliyet (DÖF)",
    "formCode": "İSG-DÖF",
    "purpose": "Tespit edilen uygunsuzluğun nedenini, düzeltmesini, kalıcı faaliyetini ve etkinlik kontrolünü kayıt altına almak.",
    "mandatorySections": [
      "Uygunsuzluk kaydı",
      "Objektif kanıt",
      "Acil düzeltme",
      "Kök neden değerlendirmesi",
      "Düzeltici / önleyici faaliyet",
      "Sorumlu ve termin",
      "Etkinlik doğrulaması ve kapatma"
    ],
    "signatureRoles": [
      "Tespiti Yapan",
      "Bölüm Sorumlusu",
      "İSG Uzmanı",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "recommended",
    "showRisk": true,
    "fields": [
      {
        "key": "findingDate",
        "label": "Tespit tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "findingSource",
        "label": "Tespitin kaynağı",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Saha denetimi",
          "Risk değerlendirmesi",
          "İş kazası / olay incelemesi",
          "Ramak kala",
          "Çalışan bildirimi",
          "Kurul kararı",
          "İç / dış denetim",
          "Diğer"
        ]
      },
      {
        "key": "location",
        "label": "Uygunsuzluğun yeri",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "nonconformity",
        "label": "Uygunsuzluğun açık tanımı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "objectiveEvidence",
        "label": "Objektif kanıt / kayıt",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Fotoğraf, ölçüm, belge, gözlem veya tanık kaydı",
        "full": true
      },
      {
        "key": "immediateCorrection",
        "label": "Alınan acil / geçici önlem",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "rootCause",
        "label": "Kök neden değerlendirmesi",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "correctiveAction",
        "label": "Planlanan kalıcı faaliyet",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "responsible",
        "label": "Faaliyet sorumlusu",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "targetDate",
        "label": "Termin tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "closureEvidence",
        "label": "Kapatma kanıtı",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "effectivenessReview",
        "label": "Etkinlik kontrol yöntemi ve sonucu",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "Risk kontrol tedbirlerinin uygulanması ve izlenmesi; Bakanlık İSG yönetim rehberlerindeki düzeltici faaliyet yaklaşımı",
    "classification": "Kurumsal takip formu"
  },
  "site_inspection": {
    "label": "Saha Denetim / Gözlem Raporu",
    "formCode": "İSG-SDR",
    "purpose": "Saha denetiminin kapsamını, gözlenen uygunlukları, uygunsuzlukları ve takip faaliyetlerini kayıt altına almak.",
    "mandatorySections": [
      "Denetim bilgileri",
      "Denetim kapsamı",
      "Olumlu gözlemler",
      "Uygunsuzluk ve tehlike kayıtları",
      "Acil tedbirler",
      "Faaliyet ve takip planı"
    ],
    "signatureRoles": [
      "Denetimi Yapan",
      "Bölüm Sorumlusu",
      "İSG Uzmanı"
    ],
    "imageMode": "recommended",
    "showRisk": true,
    "fields": [
      {
        "key": "inspectionDate",
        "label": "Denetim tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "inspectionTime",
        "label": "Denetim saati",
        "type": "time",
        "required": false,
        "group": "Belge Bilgileri"
      },
      {
        "key": "inspectors",
        "label": "Denetimi yapanlar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "location",
        "label": "Denetlenen bölüm / lokasyon",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "inspectionScope",
        "label": "Denetim kapsamı ve kriterleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "positiveObservations",
        "label": "Uygun uygulamalar / olumlu gözlemler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "observations",
        "label": "Tespitler ve uygunsuzluklar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "immediateActions",
        "label": "Yerinde alınan acil tedbirler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "followUpDate",
        "label": "Takip kontrol tarihi",
        "type": "date",
        "required": false,
        "group": "Belge Bilgileri"
      }
    ],
    "sourceBasis": "Bakanlık sektörel İSG yönetim rehberlerindeki denetim ve performans izleme yaklaşımı",
    "classification": "Kurumsal denetim kaydı"
  },
  "nonconformity": {
    "label": "Uygunsuzluk Tespit Tutanağı",
    "formCode": "İSG-UTT",
    "purpose": "Mevzuat, talimat, prosedür veya işyeri kuralına aykırı durumu taraflarıyla birlikte tutanak altına almak.",
    "mandatorySections": [
      "Tutanak bilgileri",
      "Uygunsuzluğun yeri ve zamanı",
      "Uygunsuzluğun tanımı ve dayanağı",
      "Objektif kanıt",
      "Geçici önlem",
      "Kalıcı faaliyet",
      "Tebliğ ve imzalar"
    ],
    "signatureRoles": [
      "Tespiti Yapan",
      "Tebellüğ Eden / Bölüm Sorumlusu",
      "İSG Uzmanı",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "recommended",
    "showRisk": true,
    "fields": [
      {
        "key": "recordDate",
        "label": "Tutanak tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "recordTime",
        "label": "Tutanak saati",
        "type": "time",
        "required": false,
        "group": "Belge Bilgileri"
      },
      {
        "key": "location",
        "label": "Yer / bölüm",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "personsPresent",
        "label": "Hazır bulunan kişiler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "criterion",
        "label": "Aykırılık ölçütü / dayanak",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Mevzuat, talimat, prosedür veya kurul kararı",
        "full": true
      },
      {
        "key": "nonconformity",
        "label": "Tespit edilen uygunsuzluk",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "objectiveEvidence",
        "label": "Objektif kanıt",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "temporaryMeasure",
        "label": "Alınan geçici önlem",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "requiredAction",
        "label": "İstenen kalıcı faaliyet",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "responsible",
        "label": "Sorumlu",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "targetDate",
        "label": "Termin",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      }
    ],
    "sourceBasis": "6331 sayılı Kanun kapsamındaki kayıt ve bildirim yükümlülükleri; işyeri iç prosedürleri",
    "classification": "Kurumsal tutanak"
  },
  "hazard_notification": {
    "label": "Tehlike Bildirim Formu",
    "formCode": "İSG-TBF",
    "purpose": "Çalışanın veya ilgilinin gördüğü tehlikeyi ve önerisini kurul ya da işverene iletmesini kayıt altına almak.",
    "mandatorySections": [
      "Bildiren bilgileri",
      "Bildirim zamanı ve yeri",
      "Tehlikenin anlatımı",
      "Etkilenebilecek kişiler",
      "Öneri ve ilk önlem",
      "Değerlendirme ve karar"
    ],
    "signatureRoles": [
      "Bildiren",
      "Değerlendiren",
      "Bölüm Sorumlusu / Kurul Başkanı"
    ],
    "imageMode": "optional",
    "showRisk": true,
    "fields": [
      {
        "key": "reporter",
        "label": "Bildirimi yapan",
        "type": "text",
        "required": false,
        "group": "Belge Bilgileri"
      },
      {
        "key": "reportDate",
        "label": "Bildirim tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "reportTime",
        "label": "Bildirim saati",
        "type": "time",
        "required": false,
        "group": "Belge Bilgileri"
      },
      {
        "key": "location",
        "label": "Tehlikenin yeri",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "hazardDescription",
        "label": "Tehlikenin açıklaması",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "affectedPeople",
        "label": "Etkilenebilecek kişiler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "suggestion",
        "label": "Önlem için öneri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "urgentMeasure",
        "label": "Derhal alınan önlem",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "evaluation",
        "label": "Kurul / işveren değerlendirmesi",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "ÇSGB İşyerlerinde İSG Kurulları Çalışma Rehberi Ek-2 tehlike bildirimi örneği",
    "classification": "Bakanlık rehberinde örnek formu bulunan kayıt"
  },
  "near_miss": {
    "label": "Ramak Kala Bildirim ve İnceleme",
    "formCode": "İSG-RK",
    "purpose": "Zarar doğurmayan ancak zarar potansiyeli taşıyan olayın koşullarını ve önleyici faaliyetleri kayıt altına almak.",
    "mandatorySections": [
      "Olay bilgileri",
      "Olayın oluş şekli",
      "Potansiyel sonuçlar",
      "Tanıklar ve kanıtlar",
      "Doğrudan / kök nedenler",
      "Acil ve kalıcı faaliyetler"
    ],
    "signatureRoles": [
      "Bildirimi Yapan",
      "İnceleme Ekibi",
      "İSG Uzmanı",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "recommended",
    "showRisk": true,
    "fields": [
      {
        "key": "eventDate",
        "label": "Olay tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "eventTime",
        "label": "Olay saati",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "location",
        "label": "Olay yeri",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "reporter",
        "label": "Bildirimi yapan",
        "type": "text",
        "required": false,
        "group": "Belge Bilgileri"
      },
      {
        "key": "involvedPeople",
        "label": "İlgili kişiler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "eventDescription",
        "label": "Olayın oluş şekli",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "potentialConsequences",
        "label": "Gerçekleşebilecek sonuçlar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "witnesses",
        "label": "Tanıklar",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "immediateActions",
        "label": "Olay sonrası alınan ilk tedbirler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "causeAssessment",
        "label": "Neden değerlendirmesi",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "preventiveActions",
        "label": "Tekrarı önleyici faaliyetler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "6331 sayılı Kanun Madde 14 kapsamında olay kayıtları; Bakanlık İSG yönetim rehberlerindeki olay inceleme yaklaşımı",
    "classification": "Olay kayıt formu"
  },
  "incident_investigation": {
    "label": "Olay İnceleme Raporu",
    "formCode": "İSG-OİR",
    "purpose": "İSG olayını deliller, olay dizisi, nedenler ve faaliyet planıyla sistematik biçimde incelemek.",
    "mandatorySections": [
      "İnceleme görevlendirmesi",
      "Olay bilgileri",
      "Olay yeri ve deliller",
      "Olay dizisi",
      "İlgili kişi ve tanık anlatımları",
      "Doğrudan nedenler",
      "Kök nedenler",
      "Faaliyet planı ve takip"
    ],
    "signatureRoles": [
      "İnceleme Ekibi",
      "İSG Uzmanı",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "recommended",
    "showRisk": true,
    "fields": [
      {
        "key": "eventDate",
        "label": "Olay tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "eventTime",
        "label": "Olay saati",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "location",
        "label": "Olay yeri",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "investigationTeam",
        "label": "İnceleme ekibi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "eventDescription",
        "label": "Olayın ayrıntılı açıklaması",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "timeline",
        "label": "Olay dizisi / zaman çizelgesi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "evidence",
        "label": "Toplanan delil ve kayıtlar",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "witnessStatements",
        "label": "Tanık / ilgili kişi anlatımları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "directCauses",
        "label": "Doğrudan nedenler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "rootCauses",
        "label": "Kök / sistem nedenleri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "actions",
        "label": "Önerilen faaliyetler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "6331 sayılı Kanun Madde 14; Bakanlık olay bildirimi ve soruşturma rehber yaklaşımı",
    "classification": "İnceleme raporu"
  },
  "accident_preliminary": {
    "label": "İş Kazası Ön İnceleme Raporu",
    "formCode": "İSG-İKÖ",
    "purpose": "İş kazasının ilk bilgilerini, yaralanma durumunu, delilleri ve acil tedbirleri gecikmeden kayıt altına almak.",
    "mandatorySections": [
      "Kazalı çalışan bilgileri",
      "Kaza zamanı ve yeri",
      "Olayın ilk anlatımı",
      "Yaralanma ve ilk yardım / sevk bilgisi",
      "Tanıklar",
      "İlk deliller",
      "Acil tedbirler",
      "İlk neden değerlendirmesi",
      "Bildirim ve takip"
    ],
    "signatureRoles": [
      "Tutanağı Düzenleyenler",
      "İSG Uzmanı",
      "İşyeri Hekimi",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "recommended",
    "showRisk": true,
    "fields": [
      {
        "key": "employeeName",
        "label": "Kazalı çalışanın adı soyadı",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "employeeJob",
        "label": "Görevi / mesleği",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "employmentStart",
        "label": "İşe giriş tarihi",
        "type": "date",
        "required": false,
        "group": "Belge Bilgileri"
      },
      {
        "key": "eventDate",
        "label": "Kaza tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "eventTime",
        "label": "Kaza saati",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "location",
        "label": "Kaza yeri",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "eventDescription",
        "label": "Kazanın oluş şekli",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "injuryInfo",
        "label": "Yaralanma / etkilenen bölge",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "firstAidReferral",
        "label": "İlk yardım, sağlık kuruluşu ve sevk bilgileri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "witnesses",
        "label": "Tanıklar",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "evidence",
        "label": "Korunan deliller ve kayıtlar",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "immediateMeasures",
        "label": "Alınan acil tedbirler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "notificationInfo",
        "label": "İç ve resmî bildirim bilgileri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "6331 sayılı Kanun Madde 14; iş kazası kayıt ve bildirim yükümlülükleri",
    "classification": "Ön inceleme kaydı; SGK bildiriminin yerine geçmez"
  },
  "work_permit": {
    "label": "Genel Çalışma İzin Formu",
    "formCode": "İSG-ÇİF",
    "purpose": "Özel riskli bir işin tanımlı süre, ekip, izolasyon ve tedbirlerle yürütülmesine izin vermek.",
    "mandatorySections": [
      "İşin tanımı ve sınırları",
      "İzin süresi",
      "Ekip ve sorumlular",
      "Tehlikeler",
      "İzolasyonlar",
      "Kontrol tedbirleri ve KKD",
      "İşe başlama onayı",
      "Vardiya devri",
      "İş bitimi ve kapatma"
    ],
    "signatureRoles": [
      "İzin Veren",
      "İşi Yapan Ekip Sorumlusu",
      "İSG Kontrolü",
      "İzin Kapatma"
    ],
    "imageMode": "optional",
    "showRisk": true,
    "fields": [
      {
        "key": "workDescription",
        "label": "Yapılacak iş",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "workArea",
        "label": "Çalışma alanı",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "startDate",
        "label": "Başlangıç tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "startTime",
        "label": "Başlangıç saati",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "endDate",
        "label": "Bitiş tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "endTime",
        "label": "Bitiş saati",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "teamMembers",
        "label": "Çalışacak ekip",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "hazards",
        "label": "İşe özgü tehlikeler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "isolations",
        "label": "Enerji / proses izolasyonları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "precautions",
        "label": "İşe başlamadan sağlanacak tedbirler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "ppe",
        "label": "Gerekli KKD",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "emergencyArrangement",
        "label": "Acil durum ve kurtarma düzeni",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "permitConditions",
        "label": "İznin özel koşulları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "İşe özgü risk mevzuatı ve işyeri çalışma izin sistemi",
    "classification": "İşyeri iç çalışma izin kaydı"
  },
  "hot_work": {
    "label": "Sıcak Çalışma İzin Formu",
    "formCode": "İSG-SÇİ",
    "purpose": "Alev, kıvılcım veya yüksek ısı oluşturan işi yangın ve patlama tedbirleri altında yürütmek.",
    "mandatorySections": [
      "İş ve alan bilgileri",
      "İzin süresi",
      "Yanıcı / parlayıcı maddelerin kontrolü",
      "Gaz ölçümü ve havalandırma",
      "İzolasyonlar",
      "Yangın söndürme düzeni",
      "Yangın gözcüsü",
      "İş sonrası kontrol ve kapatma"
    ],
    "signatureRoles": [
      "İzin Veren",
      "İşi Yapan",
      "Yangın Gözcüsü",
      "İSG Kontrolü",
      "İzin Kapatma"
    ],
    "imageMode": "optional",
    "showRisk": true,
    "fields": [
      {
        "key": "workDescription",
        "label": "Sıcak çalışmanın türü",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Kaynak",
          "Kesme / taşlama",
          "Lehimleme",
          "Açık alev / ısıtma",
          "Diğer"
        ]
      },
      {
        "key": "workArea",
        "label": "Çalışma alanı",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "startDate",
        "label": "Başlangıç tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "startTime",
        "label": "Başlangıç saati",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "endTime",
        "label": "Bitiş saati",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "flammablesRemoved",
        "label": "Yanıcı maddeler uzaklaştırıldı mı?",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Evet",
          "Hayır",
          "Uygulanmaz"
        ]
      },
      {
        "key": "openingsProtected",
        "label": "Kıvılcım geçiş açıklıkları korundu mu?",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Evet",
          "Hayır",
          "Uygulanmaz"
        ]
      },
      {
        "key": "gasMeasurement",
        "label": "Gaz ölçümü ve sonuçları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "ventilation",
        "label": "Havalandırma durumu",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "isolations",
        "label": "Hat / enerji izolasyonları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "extinguishers",
        "label": "Söndürme ekipmanı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "fireWatch",
        "label": "Yangın gözcüsü ve görev süresi",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "postWorkCheck",
        "label": "İş sonrası kontrol süresi ve yöntemi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "Yangın, patlayıcı ortam ve işe özgü çalışma güvenliği düzenlemeleri",
    "classification": "İşyeri iç çalışma izin kaydı"
  },
  "height_work": {
    "label": "Yüksekte Çalışma İzin ve Kontrol Formu",
    "formCode": "İSG-YÇİ",
    "purpose": "Seviye farkı bulunan çalışmada erişim, toplu koruma, düşüş durdurma ve kurtarma koşullarını doğrulamak.",
    "mandatorySections": [
      "Çalışma yeri ve yüksekliği",
      "İzin süresi",
      "Erişim sistemi",
      "Toplu koruma",
      "Ankraj ve yaşam hattı",
      "KKD",
      "Hava koşulları",
      "Düşen cisim kontrolü",
      "Kurtarma planı",
      "İzin kapatma"
    ],
    "signatureRoles": [
      "İzin Veren",
      "Ekip Sorumlusu",
      "İSG Kontrolü",
      "İzin Kapatma"
    ],
    "imageMode": "optional",
    "showRisk": true,
    "fields": [
      {
        "key": "workDescription",
        "label": "Yapılacak çalışma",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "workArea",
        "label": "Çalışma yeri",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "workHeight",
        "label": "Çalışma yüksekliği / seviye farkı",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "startDate",
        "label": "Tarih",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "startTime",
        "label": "Başlangıç saati",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "endTime",
        "label": "Bitiş saati",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "accessSystem",
        "label": "Erişim sistemi",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Sabit platform / merdiven",
          "İskele",
          "Seyyar merdiven",
          "Yükseltilebilir platform",
          "İple erişim",
          "Diğer"
        ]
      },
      {
        "key": "collectiveProtection",
        "label": "Korkuluk, platform, ağ vb. toplu koruma",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "anchorSystem",
        "label": "Ankraj / yaşam hattı bilgileri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "ppe",
        "label": "Düşmeye karşı KKD",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "weather",
        "label": "Hava ve çevre koşulları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "fallingObjects",
        "label": "Düşen cisimlere karşı tedbirler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "rescuePlan",
        "label": "Kurtarma planı ve ekipmanı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "Yapı İşlerinde İş Sağlığı ve Güvenliği Yönetmeliği ve yüksekte çalışma rehberleri",
    "classification": "İşyeri iç çalışma izin kaydı"
  },
  "confined_space": {
    "label": "Kapalı Alan Çalışma İzin Formu",
    "formCode": "İSG-KAİ",
    "purpose": "Kapalı alana giriş öncesinde atmosfer, izolasyon, gözetim, haberleşme ve kurtarma şartlarını doğrulamak.",
    "mandatorySections": [
      "Kapalı alan tanımı",
      "İzin süresi",
      "Giriş ekibi ve gözcü",
      "Enerji ve hat izolasyonları",
      "Atmosfer ölçümleri",
      "Havalandırma",
      "Haberleşme",
      "KKD ve ekipman",
      "Kurtarma düzeni",
      "Giriş / çıkış kaydı",
      "İzin kapatma"
    ],
    "signatureRoles": [
      "İzin Veren",
      "Giriş Sorumlusu",
      "Gözcü",
      "Gaz Ölçümünü Yapan",
      "İSG Kontrolü",
      "İzin Kapatma"
    ],
    "imageMode": "optional",
    "showRisk": true,
    "fields": [
      {
        "key": "spaceDefinition",
        "label": "Kapalı alanın adı ve tanımı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "workDescription",
        "label": "Yapılacak iş",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "startDate",
        "label": "Tarih",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "startTime",
        "label": "Başlangıç",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "endTime",
        "label": "Bitiş",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "entryTeam",
        "label": "Giriş yapacak kişiler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "attendant",
        "label": "Gözcü",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "isolations",
        "label": "Enerji, akışkan ve mekanik izolasyonlar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "gasMeasurements",
        "label": "Oksijen / yanıcı / toksik gaz ölçümleri ve saatleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "ventilation",
        "label": "Havalandırma yöntemi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "communication",
        "label": "Haberleşme yöntemi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "ppeEquipment",
        "label": "KKD ve giriş ekipmanı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "rescuePlan",
        "label": "Kurtarma ekibi, yöntemi ve ekipmanı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "Kimyasal, patlayıcı ortam, acil durum ve işe özgü risk düzenlemeleri",
    "classification": "İşyeri iç çalışma izin kaydı"
  },
  "electrical_work": {
    "label": "Elektrik Çalışma İzin Formu",
    "formCode": "İSG-EÇİ",
    "purpose": "Elektrik çalışmalarında enerjisiz çalışma, gerilimsizlik doğrulaması, kilitleme-etiketleme ve yetkilendirme şartlarını kayıt altına almak.",
    "mandatorySections": [
      "İşin kapsamı",
      "Devre / ekipman bilgileri",
      "Yetkili ekip",
      "Enerji kesme noktaları",
      "Kilitleme ve etiketleme",
      "Gerilimsizlik kontrolü",
      "Topraklama ve kısa devre",
      "Yaklaşma ve bariyerler",
      "Enerji verme onayı"
    ],
    "signatureRoles": [
      "İzin Veren",
      "Elektrik Yetkilisi",
      "İşi Yapan Ekip Sorumlusu",
      "İSG Kontrolü",
      "Enerji Verme Onayı"
    ],
    "imageMode": "optional",
    "showRisk": true,
    "fields": [
      {
        "key": "workDescription",
        "label": "Elektrik işinin tanımı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "equipmentCircuit",
        "label": "Ekipman / pano / devre bilgisi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "workArea",
        "label": "Çalışma yeri",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "authorizedTeam",
        "label": "Yetkili çalışanlar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "isolationPoints",
        "label": "Enerji kesme ve izolasyon noktaları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "lotoDetails",
        "label": "Kilitleme-etiketleme bilgileri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "absenceOfVoltage",
        "label": "Gerilimsizlik kontrolü; cihaz ve sonuç",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "earthing",
        "label": "Topraklama / kısa devre uygulaması",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "barriers",
        "label": "Bariyer, işaretleme ve yaklaşma mesafesi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "reenergization",
        "label": "Enerji verme öncesi kontrol koşulları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "Elektrik tesisleri ve iş ekipmanları güvenlik hükümleri; kilitleme-etiketleme iyi uygulamaları",
    "classification": "İşyeri iç çalışma izin kaydı"
  },
  "lifting_plan": {
    "label": "Kaldırma Operasyonu Planı",
    "formCode": "İSG-KOP",
    "purpose": "Kaldırma operasyonunu yük, kapasite, zemin, sapanlama, personel ve iletişim açısından planlamak.",
    "mandatorySections": [
      "Yük bilgileri",
      "Kaldırma ekipmanı",
      "Kapasite ve çalışma yarıçapı",
      "Zemin ve denge",
      "Sapan / aksesuar seçimi",
      "Operatör, sapancı ve işaretçi",
      "Kaldırma güzergâhı ve yasak alan",
      "Haberleşme",
      "Operasyon adımları",
      "Acil durum"
    ],
    "signatureRoles": [
      "Planı Hazırlayan",
      "Operatör",
      "İşaretçi / Sapancı",
      "İzin Veren"
    ],
    "imageMode": "optional",
    "showRisk": true,
    "fields": [
      {
        "key": "loadDescription",
        "label": "Yükün tanımı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "loadWeight",
        "label": "Yük ağırlığı ve ağırlık merkezi",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "liftingEquipment",
        "label": "Kaldırma ekipmanı; marka/model/kapasite",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "radiusCapacity",
        "label": "Çalışma yarıçapı ve kapasite uygunluğu",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "groundConditions",
        "label": "Zemin ve denge koşulları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "rigging",
        "label": "Sapan, mapa ve aksesuar bilgileri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "team",
        "label": "Operatör, sapancı ve işaretçi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "routeExclusion",
        "label": "Güzergâh ve yasak alan",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "communication",
        "label": "İşaret / telsiz yöntemi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "sequence",
        "label": "Operasyon sırası",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "emergency",
        "label": "Acil durum düzeni",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "İş Ekipmanlarının Kullanımında Sağlık ve Güvenlik Şartları Hakkında Yönetmelik ve kaldırma rehberleri",
    "classification": "Operasyon planı"
  },
  "excavation": {
    "label": "Kazı Çalışma İzin ve Kontrol Formu",
    "formCode": "İSG-KZİ",
    "purpose": "Kazı çalışmasında altyapı, göçük, erişim, trafik, çevreleme ve su risklerini kontrol etmek.",
    "mandatorySections": [
      "Kazı yeri ve ölçüleri",
      "İzin süresi",
      "Yeraltı tesisat kontrolü",
      "Şev / iksa sistemi",
      "Erişim ve çıkış",
      "Araç ve malzeme mesafesi",
      "Su ve atmosfer kontrolü",
      "Çevreleme ve işaretleme",
      "Günlük kontrol",
      "Kapatma"
    ],
    "signatureRoles": [
      "İzin Veren",
      "Kazı Sorumlusu",
      "İSG Kontrolü",
      "İzin Kapatma"
    ],
    "imageMode": "optional",
    "showRisk": true,
    "fields": [
      {
        "key": "excavationLocation",
        "label": "Kazı yeri",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "dimensions",
        "label": "Tahmini derinlik, genişlik ve uzunluk",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "workDescription",
        "label": "Yapılacak iş",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "utilityCheck",
        "label": "Yeraltı hatları ve izin / proje kontrolü",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "soilSupport",
        "label": "Zemin türü, şev veya iksa yöntemi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "access",
        "label": "Güvenli giriş / çıkış",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "vehicleSpoilDistance",
        "label": "Araç ve hafriyat yaklaşma mesafeleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "waterAtmosphere",
        "label": "Su birikimi ve gerekiyorsa atmosfer kontrolü",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "barricading",
        "label": "Çevreleme, aydınlatma ve işaretleme",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "competentInspection",
        "label": "Günlük kontrolü yapacak yetkin kişi",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      }
    ],
    "sourceBasis": "Yapı İşlerinde İş Sağlığı ve Güvenliği Yönetmeliği ve ÇSGB kanal kazısı rehberi",
    "classification": "İşyeri iç çalışma izin kaydı"
  },
  "ppe_control": {
    "label": "KKD Kontrol Formu",
    "formCode": "İSG-KKD",
    "purpose": "İşe uygun KKD’nin seçimini, teslimini, kondisyonunu ve doğru kullanımını kontrol etmek.",
    "mandatorySections": [
      "Çalışan / ekip bilgileri",
      "İş ve maruziyet",
      "Gerekli KKD",
      "Teslim edilen KKD",
      "Standart / uygunluk",
      "Kondisyon ve son kullanım",
      "Kullanım gözlemi",
      "Eğitim",
      "Değişim / faaliyet"
    ],
    "signatureRoles": [
      "Kontrolü Yapan",
      "Çalışan / Kullanıcı",
      "Bölüm Sorumlusu"
    ],
    "imageMode": "optional",
    "showRisk": false,
    "fields": [
      {
        "key": "employeeTeam",
        "label": "Çalışan / ekip",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "jobRisk",
        "label": "Yapılan iş ve maruziyetler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "requiredPpe",
        "label": "Gerekli KKD listesi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "issuedPpe",
        "label": "Teslim edilmiş KKD ve teslim tarihleri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "standards",
        "label": "Standart / CE / uygunluk bilgileri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "condition",
        "label": "Kondisyon ve hijyen durumu",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "usage",
        "label": "Doğru kullanım gözlemi",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "training",
        "label": "KKD eğitimi / bilgilendirme durumu",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Evet",
          "Hayır",
          "Uygulanmaz"
        ]
      },
      {
        "key": "replacementAction",
        "label": "Değişim veya düzeltici işlem",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "Kişisel Koruyucu Donanımların İşyerlerinde Kullanılması Hakkında Yönetmelik",
    "classification": "Kontrol ve teslim takip formu"
  },
  "ppe_delivery": {
    "label": "KKD Teslim / Zimmet Formu",
    "formCode": "İSG-KKZ",
    "purpose": "Çalışana verilen kişisel koruyucu donanımları, miktarlarını, teslim tarihini ve kullanım taahhüdünü kayıt altına almak.",
    "mandatorySections": [
      "Çalışan bilgileri",
      "İş / bölüm",
      "Teslim edilen KKD tablosu",
      "Kullanım ve bakım bilgilendirmesi",
      "Teslim eden / teslim alan imzaları"
    ],
    "signatureRoles": [
      "Teslim Eden",
      "Teslim Alan Çalışan",
      "Bölüm Sorumlusu"
    ],
    "imageMode": "none",
    "showRisk": false,
    "fields": [
      {
        "key": "employeeName",
        "label": "Çalışanın adı soyadı",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "employeeId",
        "label": "Sicil / personel no",
        "type": "text",
        "required": false,
        "group": "Belge Bilgileri"
      },
      {
        "key": "departmentJob",
        "label": "Bölüm ve görevi",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "deliveryDate",
        "label": "Teslim tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "ppeList",
        "label": "Teslim edilen KKD’ler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Her satır: KKD adı | marka/model | beden | miktar | seri/lot | yenileme süresi",
        "full": true
      },
      {
        "key": "usageCommitment",
        "label": "Kullanım, bakım ve iade bilgilendirmesi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "Kişisel Koruyucu Donanımların İşyerlerinde Kullanılması Hakkında Yönetmelik",
    "classification": "Zimmet ve teslim kaydı"
  },
  "equipment_control": {
    "label": "İş Ekipmanı Saha Kontrol Formu",
    "formCode": "İSG-EKF",
    "purpose": "İş ekipmanının günlük / saha kullanım koşullarını, görünür güvenlik unsurlarını ve periyodik kontrol durumunu değerlendirmek.",
    "mandatorySections": [
      "Ekipman kimliği",
      "Operatör yetkinliği",
      "Periyodik kontrol",
      "Koruyucular",
      "Acil durdurma",
      "Enerji sistemleri",
      "Bakım ve arıza",
      "Çalışma alanı",
      "Sonuç ve faaliyet"
    ],
    "signatureRoles": [
      "Kontrolü Yapan",
      "Operatör",
      "Bölüm Sorumlusu"
    ],
    "imageMode": "recommended",
    "showRisk": true,
    "fields": [
      {
        "key": "equipmentType",
        "label": "Ekipman türü",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "equipmentId",
        "label": "Ekipman / sicil no",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "location",
        "label": "Bulunduğu yer",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "operator",
        "label": "Operatör",
        "type": "text",
        "required": false,
        "group": "Belge Bilgileri"
      },
      {
        "key": "operatorAuthorization",
        "label": "Operatör yetkinliği",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "periodicControl",
        "label": "Periyodik kontrol tarihi ve geçerliliği",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "guards",
        "label": "Koruyucu ve emniyet tertibatı",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "emergencyStop",
        "label": "Acil durdurma",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "energySystems",
        "label": "Elektrik / hidrolik / pnömatik durum",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "maintenanceFaults",
        "label": "Bakım, arıza ve sızıntılar",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "resultAction",
        "label": "Kullanım kararı ve faaliyet",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "İş Ekipmanlarının Kullanımında Sağlık ve Güvenlik Şartları Hakkında Yönetmelik",
    "classification": "Saha kontrolü; yetkili periyodik kontrol raporunun yerine geçmez"
  },
  "fire_control": {
    "label": "Yangın Güvenliği Kontrol Raporu",
    "formCode": "İSG-YGK",
    "purpose": "Yangın önleme, algılama, söndürme ve tahliye koşullarını sistematik olarak kontrol etmek.",
    "mandatorySections": [
      "Bina / alan bilgileri",
      "Yangın yükü ve kaynaklar",
      "Kaçış yolları ve çıkışlar",
      "Söndürme cihazları",
      "Algılama ve alarm",
      "Acil aydınlatma ve işaretler",
      "Yanıcı madde depolama",
      "Ekipler ve eğitim",
      "Eksiklik ve faaliyetler"
    ],
    "signatureRoles": [
      "Kontrolü Yapan",
      "Yangın Ekip Sorumlusu",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "recommended",
    "showRisk": true,
    "fields": [
      {
        "key": "location",
        "label": "Kontrol edilen bina / alan",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "controlDate",
        "label": "Kontrol tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "fireSources",
        "label": "Yangın kaynakları ve yangın yükü",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "escapeRoutes",
        "label": "Kaçış yolları ve acil çıkışlar",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "extinguishers",
        "label": "Söndürme cihazları; sayı, erişim ve kontrol",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "alarmDetection",
        "label": "Algılama ve alarm sistemi",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "emergencyLighting",
        "label": "Acil aydınlatma ve işaretler",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "flammableStorage",
        "label": "Yanıcı / parlayıcı madde düzeni",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "teamTraining",
        "label": "Yangın ekipleri ve eğitim / tatbikat durumu",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "deficiencies",
        "label": "Eksiklikler ve faaliyetler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "Binaların Yangından Korunması Hakkında Yönetmelik ve İşyerlerinde Acil Durumlar Hakkında Yönetmelik",
    "classification": "Kontrol raporu"
  },
  "emergency_control": {
    "label": "Acil Durum Hazırlık Kontrolü",
    "formCode": "İSG-ADK",
    "purpose": "İşyerinin acil durum planı, ekipleri, haberleşmesi, tahliyesi ve ekipmanlarının hazır olma durumunu kontrol etmek.",
    "mandatorySections": [
      "Acil durum planı",
      "Belirlenen senaryolar",
      "Ekip ve görevlendirmeler",
      "İletişim listeleri",
      "Tahliye ve toplanma",
      "Kroki ve işaretler",
      "Ekipman",
      "Eğitim ve tatbikat",
      "Eksiklik ve faaliyetler"
    ],
    "signatureRoles": [
      "Kontrolü Yapan",
      "Acil Durum Koordinatörü",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "optional",
    "showRisk": true,
    "fields": [
      {
        "key": "planDateValidity",
        "label": "Plan tarihi, revizyonu ve geçerliliği",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "scenarios",
        "label": "Belirlenmiş acil durumlar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "teams",
        "label": "Ekipler ve görevlendirmeler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "contacts",
        "label": "İç / dış acil iletişim listeleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "evacuation",
        "label": "Tahliye yöntemi ve toplanma alanı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "mapsSigns",
        "label": "Krokiler, yönlendirme ve işaretler",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "equipment",
        "label": "Acil durum ekipmanları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "trainingDrills",
        "label": "Eğitim ve tatbikat kayıtları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "deficiencies",
        "label": "Eksiklikler ve faaliyetler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "İşyerlerinde Acil Durumlar Hakkında Yönetmelik ve ÇSGB Acil Durum Planı Hazırlama Rehberi",
    "classification": "Hazırlık kontrol formu"
  },
  "emergency_plan": {
    "label": "Acil Durum Planı",
    "formCode": "İSG-ADP",
    "purpose": "İşyerinde belirlenen acil durumları, önleyici tedbirleri, müdahale ve tahliye yöntemlerini, ekipleri ve krokileri bütünleşik olarak dokümante etmek.",
    "mandatorySections": [
      "İşyeri ve hazırlayan bilgileri",
      "Hazırlanma / geçerlilik tarihleri",
      "Belirlenen acil durumlar",
      "Önleyici ve sınırlandırıcı tedbirler",
      "Müdahale yöntemleri",
      "Tahliye yöntemleri",
      "Acil durum ekipleri ve koordinasyon",
      "İç / dış iletişim",
      "Toplanma alanı",
      "Kroki ve plan ekleri",
      "Tatbikat ve yenileme"
    ],
    "signatureRoles": [
      "Hazırlayanlar",
      "İSG Uzmanı",
      "İşyeri Hekimi",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "optional",
    "showRisk": false,
    "fields": [
      {
        "key": "preparedBy",
        "label": "Planı hazırlayanlar; ad, soyad ve unvan",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "preparedDate",
        "label": "Hazırlanma tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "validUntil",
        "label": "Geçerlilik / gözden geçirme tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "emergencyScenarios",
        "label": "Belirlenen acil durumlar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Yangın, patlama, kimyasal yayılım, doğal afet, sabotaj, tıbbi acil durum vb.",
        "full": true
      },
      {
        "key": "preventiveMeasures",
        "label": "Önleyici ve sınırlandırıcı tedbirler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "responseMethods",
        "label": "Müdahale yöntemleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "evacuationMethods",
        "label": "Tahliye yöntemleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "emergencyTeams",
        "label": "Söndürme, kurtarma, koruma ve ilk yardım ekipleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "coordinator",
        "label": "Acil durum koordinatörü",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "contacts",
        "label": "Acil iletişim numaraları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "assemblyPoint",
        "label": "Toplanma alanı ve sayım yöntemi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "mapContents",
        "label": "Krokide gösterilecek unsurlar ve ek planlar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "drillReview",
        "label": "Tatbikat ve yenileme planı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "İşyerlerinde Acil Durumlar Hakkında Yönetmelik Madde 12 ve ÇSGB Acil Durum Planı Hazırlama Rehberi",
    "classification": "Mevzuatta asgari içeriği belirlenmiş belge"
  },
  "emergency_team_assignment": {
    "label": "Acil Durum Ekip Görevlendirme Formu",
    "formCode": "İSG-AEG",
    "purpose": "Acil durumlarda görev yapacak ekipleri, kişileri, yedekleri ve iletişim bilgilerini yazılı olarak görevlendirmek.",
    "mandatorySections": [
      "İşyeri bilgileri",
      "Acil durum koordinatörü",
      "Ekipler ve görevleri",
      "Asıl / yedek personel",
      "İletişim bilgileri",
      "Eğitim durumu",
      "Tebliğ ve imza"
    ],
    "signatureRoles": [
      "İşveren / İşveren Vekili",
      "Acil Durum Koordinatörü",
      "Görevlendirilen Çalışanlar"
    ],
    "imageMode": "none",
    "showRisk": false,
    "fields": [
      {
        "key": "coordinator",
        "label": "Acil durum koordinatörü",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "fireTeam",
        "label": "Söndürme ekibi; asıl/yedek ve iletişim",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "rescueTeam",
        "label": "Arama-kurtarma ve tahliye ekibi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "protectionTeam",
        "label": "Koruma ekibi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "firstAidTeam",
        "label": "İlk yardım ekibi / sertifika bilgileri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "trainingStatus",
        "label": "Ekip eğitimleri ve tarihleri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "assignmentDate",
        "label": "Görevlendirme tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      }
    ],
    "sourceBasis": "İşyerlerinde Acil Durumlar Hakkında Yönetmelik görevlendirme hükümleri",
    "classification": "Görevlendirme ve tebliğ kaydı"
  },
  "chemical_control": {
    "label": "Kimyasal Risk ve Depolama Kontrolü",
    "formCode": "İSG-KMK",
    "purpose": "Kimyasalların envanterini, etiketlerini, güvenlik bilgi formlarını, depolama uyumunu ve maruziyet kontrollerini değerlendirmek.",
    "mandatorySections": [
      "Kimyasal envanteri",
      "Etiket ve ambalaj",
      "Güvenlik bilgi formları",
      "Uyumsuz kimyasalların ayrılması",
      "Depolama ve ikincil kap",
      "Havalandırma",
      "Dökülme ve acil durum",
      "KKD",
      "Atık yönetimi",
      "Faaliyetler"
    ],
    "signatureRoles": [
      "Kontrolü Yapan",
      "Kimyasal Sorumlusu",
      "İSG Uzmanı"
    ],
    "imageMode": "recommended",
    "showRisk": true,
    "fields": [
      {
        "key": "location",
        "label": "Kontrol edilen alan",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "inventory",
        "label": "Kimyasal envanteri ve miktarlar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "labels",
        "label": "Etiket ve ambalaj durumu",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "sds",
        "label": "Güncel GBF/SDS erişimi",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "compatibility",
        "label": "Birlikte depolama / uyumluluk kontrolü",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "storage",
        "label": "Dolap, raf, ikincil kap ve sıcaklık koşulları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "ventilation",
        "label": "Havalandırma ve maruziyet kontrolü",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "spillEmergency",
        "label": "Dökülme seti, göz duşu ve acil düzen",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "ppe",
        "label": "Gerekli KKD",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "waste",
        "label": "Kimyasal atık yönetimi",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "Kimyasal Maddelerle Çalışmalarda Sağlık ve Güvenlik Önlemleri Hakkında Yönetmelik",
    "classification": "Kontrol raporu"
  },
  "electrical_control": {
    "label": "Elektrik Güvenliği Saha Kontrolü",
    "formCode": "İSG-EGK",
    "purpose": "Elektrik panoları, kablolar, prizler, koruma düzenleri ve geçici tesisatın görünür güvenlik koşullarını kontrol etmek.",
    "mandatorySections": [
      "Pano ve muhafazalar",
      "Kablo ve prizler",
      "Topraklama",
      "Kaçak akım koruması",
      "Etiketleme ve erişim",
      "Geçici tesisat",
      "Periyodik kontrol kayıtları",
      "Faaliyetler"
    ],
    "signatureRoles": [
      "Kontrolü Yapan",
      "Elektrik Sorumlusu",
      "İSG Uzmanı"
    ],
    "imageMode": "recommended",
    "showRisk": true,
    "fields": [
      {
        "key": "location",
        "label": "Kontrol edilen alan",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "panels",
        "label": "Pano kapakları, kilitler ve erişim",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "cablesSockets",
        "label": "Kablo, fiş ve priz durumu",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "earthing",
        "label": "Topraklama ve eşpotansiyel kayıtları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "rcd",
        "label": "Kaçak akım koruma düzeni",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "labelsAccess",
        "label": "Etiketleme, yetkisiz erişim ve pano önü boşluğu",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "temporaryInstallations",
        "label": "Geçici tesisat / uzatma kabloları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "periodicControl",
        "label": "Periyodik kontrol raporu tarihi ve kapsamı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "actions",
        "label": "Eksiklik ve faaliyetler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "Elektrik tesisleri ve iş ekipmanları güvenlik hükümleri",
    "classification": "Saha kontrolü; yetkili ölçüm / periyodik kontrol raporunun yerine geçmez"
  },
  "ergonomic_control": {
    "label": "Ergonomi Değerlendirme Formu",
    "formCode": "İSG-ERG",
    "purpose": "Çalışma duruşu, kuvvet, tekrar, taşıma ve iş istasyonu koşullarını değerlendirmek.",
    "mandatorySections": [
      "İş ve çalışan profili",
      "Görev süresi ve sıklığı",
      "Duruşlar",
      "Kuvvet ve yük",
      "Tekrarlama",
      "Elle taşıma",
      "İş istasyonu",
      "Çevresel etmenler",
      "Çalışan geri bildirimi",
      "İyileştirmeler"
    ],
    "signatureRoles": [
      "Değerlendiren",
      "Bölüm Sorumlusu",
      "İşyeri Hekimi / İSG Uzmanı"
    ],
    "imageMode": "optional",
    "showRisk": true,
    "fields": [
      {
        "key": "taskDescription",
        "label": "Değerlendirilen görev",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "employeeProfile",
        "label": "Çalışan / grup ve çalışma süresi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "postures",
        "label": "Boyun, sırt, kol, el ve bacak duruşları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "forceLoad",
        "label": "Uygulanan kuvvet / taşınan yük",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "repetition",
        "label": "Tekrarlama sıklığı ve mola düzeni",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "manualHandling",
        "label": "Elle kaldırma ve taşıma koşulları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "workstation",
        "label": "Masa, sandalye, ekran, erişim ve ayarlanabilirlik",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "environment",
        "label": "Aydınlatma, gürültü, sıcaklık vb.",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "workerFeedback",
        "label": "Çalışan geri bildirimi",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "improvements",
        "label": "Önerilen iyileştirmeler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "Elle Taşıma İşleri Yönetmeliği, Ekranlı Araçlarla Çalışmalarda Sağlık ve Güvenlik Önlemleri Hakkında Yönetmelik ve ergonomi rehberleri",
    "classification": "Ergonomi değerlendirme kaydı"
  },
  "hygiene_control": {
    "label": "İşyeri Hijyen ve Düzen Kontrolü",
    "formCode": "İSG-HDK",
    "purpose": "Temizlik, düzen, atık, geçiş yolları ve ortak kullanım alanlarının sağlık ve güvenlik koşullarını kontrol etmek.",
    "mandatorySections": [
      "Çalışma alanı",
      "Temizlik ve dökülmeler",
      "Geçiş yolları",
      "İstif ve depolama",
      "Atık yönetimi",
      "Sosyal alanlar",
      "Haşere / koku / hijyen",
      "Faaliyetler"
    ],
    "signatureRoles": [
      "Kontrolü Yapan",
      "Bölüm Sorumlusu",
      "İSG Uzmanı"
    ],
    "imageMode": "recommended",
    "showRisk": true,
    "fields": [
      {
        "key": "location",
        "label": "Kontrol edilen alan",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "cleanliness",
        "label": "Zemin, yüzey ve dökülme durumu",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "walkways",
        "label": "Geçiş ve kaçış yolları",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Uygun",
          "Kısmen uygun",
          "Uygun değil",
          "Uygulanmaz"
        ]
      },
      {
        "key": "storage",
        "label": "İstif ve depolama düzeni",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "waste",
        "label": "Atık kutuları, ayrıştırma ve uzaklaştırma",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "welfare",
        "label": "Tuvalet, soyunma, dinlenme ve yemek alanları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "hygieneIssues",
        "label": "Koku, haşere, su ve hijyen sorunları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "actions",
        "label": "Eksiklik ve faaliyetler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "İşyeri Bina ve Eklentilerinde Alınacak Sağlık ve Güvenlik Önlemlerine İlişkin Yönetmelik",
    "classification": "Kontrol raporu"
  },
  "contractor_control": {
    "label": "Alt İşveren / Taşeron İSG Değerlendirmesi",
    "formCode": "İSG-AİD",
    "purpose": "Alt işverenin çalışan, belge, eğitim, risk ve saha koordinasyonu bakımından İSG uygunluğunu değerlendirmek.",
    "mandatorySections": [
      "Firma ve iş kapsamı",
      "Sözleşme ve sorumlular",
      "Çalışan listesi ve yetkinlikler",
      "Risk değerlendirmesi / yöntem beyanı",
      "Eğitim ve sağlık kayıtları",
      "KKD ve ekipman",
      "Çalışma izinleri",
      "Acil durum koordinasyonu",
      "Saha performansı",
      "Eksiklikler"
    ],
    "signatureRoles": [
      "Değerlendiren",
      "Alt İşveren Yetkilisi",
      "Asıl İşveren Yetkilisi",
      "İSG Uzmanı"
    ],
    "imageMode": "optional",
    "showRisk": true,
    "fields": [
      {
        "key": "contractorName",
        "label": "Alt işveren / yüklenici unvanı",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "workScope",
        "label": "Yapılacak işin kapsamı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "contractDates",
        "label": "Çalışma tarihleri / süresi",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "responsiblePeople",
        "label": "Asıl ve alt işveren sorumluları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "employeeDocuments",
        "label": "Çalışan listesi, mesleki yeterlilik ve görevlendirmeler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "riskMethod",
        "label": "Risk değerlendirmesi, yöntem beyanı ve iş planı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "trainingHealth",
        "label": "Eğitim ve sağlık uygunluk kayıtları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "ppeEquipment",
        "label": "KKD, ekipman ve periyodik kontroller",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "permitNeeds",
        "label": "Gerekli çalışma izinleri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "emergencyCoordination",
        "label": "Acil durum ve iletişim koordinasyonu",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "deficiencies",
        "label": "Eksikler ve işe başlama koşulları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "6331 sayılı Kanun asıl işveren-alt işveren koordinasyonu ve ilgili alt mevzuat",
    "classification": "Koordinasyon ve ön yeterlilik kaydı"
  },
  "annual_plan": {
    "label": "Yıllık Çalışma Planı",
    "formCode": "İSG-YÇP",
    "purpose": "Yıl içinde yürütülecek İSG faaliyetlerini hedef, zaman, sorumlu, kaynak ve izleme göstergeleriyle planlamak.",
    "mandatorySections": [
      "Yıl ve kapsam",
      "Önceki yıl girdileri",
      "İSG hedefleri",
      "Faaliyet programı",
      "Eğitim planı",
      "Çalışma ortamı gözetimi",
      "Sağlık gözetimi",
      "Acil durum ve tatbikatlar",
      "Kurul / çalışan katılımı",
      "Kaynak ve bütçe",
      "İzleme göstergeleri",
      "Onay"
    ],
    "signatureRoles": [
      "İSG Uzmanı",
      "İşyeri Hekimi",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "none",
    "showRisk": false,
    "fields": [
      {
        "key": "planYear",
        "label": "Plan yılı",
        "type": "number",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "scope",
        "label": "Plan kapsamı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "previousYearInputs",
        "label": "Önceki yıl değerlendirme raporu ve açık faaliyetler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "objectives",
        "label": "Yıllık İSG hedefleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "activitySchedule",
        "label": "Faaliyet takvimi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Her satır: faaliyet | ay/dönem | sorumlu | çıktı",
        "full": true
      },
      {
        "key": "trainingProgram",
        "label": "Planlanan eğitimler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "workplaceSurveillance",
        "label": "Saha denetimi, ölçüm ve periyodik kontroller",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "healthSurveillance",
        "label": "Sağlık gözetimi faaliyetleri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "emergencyActivities",
        "label": "Acil durum, ekip ve tatbikat çalışmaları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "participation",
        "label": "Kurul ve çalışan katılımı faaliyetleri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "resources",
        "label": "Kaynak / bütçe / dış hizmet ihtiyaçları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "indicators",
        "label": "İzleme ve başarı göstergeleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "İSG hizmetleri kapsamında yıllık çalışma planı yükümlülüğü; ÇSGB İSG yönetim rehberleri",
    "classification": "Yıllık plan"
  },
  "annual_evaluation": {
    "label": "Yıllık Değerlendirme Raporu",
    "formCode": "İSG-YDR",
    "purpose": "Yıl boyunca gerçekleştirilen İSG çalışmalarını, olayları, performansı ve sonraki yıl ihtiyaçlarını değerlendirmek.",
    "mandatorySections": [
      "Rapor yılı ve kapsam",
      "Planlanan / gerçekleşen faaliyetler",
      "İş kazaları ve ramak kala olaylar",
      "Meslek hastalığı / sağlık gözetimi verileri",
      "Eğitimler",
      "Denetim, ölçüm ve periyodik kontroller",
      "DÖF ve kurul kararları",
      "Acil durum ve tatbikatlar",
      "Hedef performansı",
      "Eksikler ve sonraki yıl önerileri"
    ],
    "signatureRoles": [
      "İSG Uzmanı",
      "İşyeri Hekimi",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "none",
    "showRisk": false,
    "fields": [
      {
        "key": "reportYear",
        "label": "Değerlendirilen yıl",
        "type": "number",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "scope",
        "label": "Rapor kapsamı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "plannedCompleted",
        "label": "Planlanan ve tamamlanan faaliyetler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "accidentData",
        "label": "İş kazası, ramak kala ve olay istatistikleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "healthData",
        "label": "Sağlık gözetimi ve mesleki risk değerlendirmesi",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "trainingData",
        "label": "Eğitim faaliyetleri ve katılım",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "inspectionMeasurement",
        "label": "Denetimler, ölçümler ve periyodik kontroller",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "actionsDecisions",
        "label": "DÖF, kurul kararları ve kapanma durumları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "emergencyDrills",
        "label": "Acil durum ve tatbikat sonuçları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "performance",
        "label": "Hedef ve performans göstergeleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "nextYearRecommendations",
        "label": "Sonraki yıl için öneri ve öncelikler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "İSG hizmetleri kapsamında yıllık değerlendirme raporu yükümlülüğü; ÇSGB yönetim rehberleri",
    "classification": "Yıllık değerlendirme raporu"
  },
  "committee_minutes": {
    "label": "İSG Kurul Toplantı Tutanağı",
    "formCode": "İSG-KTT",
    "purpose": "İSG kurul toplantısının katılımını, gündemini, görüşmelerini, kararlarını, sorumlularını ve terminlerini kayıt altına almak.",
    "mandatorySections": [
      "Toplantı bilgileri",
      "Katılan / katılmayan üyeler",
      "Gündem",
      "Önceki kararların durumu",
      "Görüşmeler",
      "Alınan kararlar",
      "Sorumlu ve terminler",
      "Bir sonraki toplantı"
    ],
    "signatureRoles": [
      "Kurul Başkanı",
      "Kurul Sekreteri",
      "Kurul Üyeleri"
    ],
    "imageMode": "none",
    "showRisk": false,
    "fields": [
      {
        "key": "meetingNo",
        "label": "Toplantı no",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "meetingType",
        "label": "Toplantı türü",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Olağan",
          "Olağanüstü"
        ]
      },
      {
        "key": "meetingDate",
        "label": "Toplantı tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "meetingTime",
        "label": "Saat",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "meetingPlace",
        "label": "Toplantı yeri",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "chair",
        "label": "Kurul başkanı",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "secretary",
        "label": "Kurul sekreteri",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "attendance",
        "label": "Katılan / katılmayan üyeler ve görevleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Her satır: ad-soyad | kurul görevi | katıldı/katılmadı",
        "full": true
      },
      {
        "key": "agenda",
        "label": "Gündem maddeleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "previousDecisions",
        "label": "Önceki kararların gerçekleşme durumu",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "discussions",
        "label": "Görüşülen hususlar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "decisions",
        "label": "Alınan kararlar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Her satır: karar | sorumlu | termin",
        "full": true
      },
      {
        "key": "nextMeeting",
        "label": "Bir sonraki toplantı tarihi / planı",
        "type": "text",
        "required": false,
        "group": "Belge Bilgileri"
      }
    ],
    "sourceBasis": "İş Sağlığı ve Güvenliği Kurulları Hakkında Yönetmelik; ÇSGB Kurullar Çalışma Rehberi Ek-4 tutanak örneği",
    "classification": "Bakanlık rehberinde örnek formu bulunan kayıt"
  },
  "committee_internal_directive": {
    "label": "İSG Kurulu İç Yönergesi",
    "formCode": "İSG-KİY",
    "purpose": "İSG kurulunun oluşumu, görevleri, toplantı ve karar usulleri ile işyerine özgü çalışma esaslarını belirlemek.",
    "mandatorySections": [
      "Amaç ve kapsam",
      "Dayanak",
      "Kurulun oluşumu",
      "Üyelerin görevleri",
      "Toplantı sıklığı ve çağrı",
      "Gündem",
      "Oylama ve karar",
      "Tutanak ve duyuru",
      "Olağanüstü toplantı",
      "Yıllık raporlama",
      "İşyerine özgü kurallar"
    ],
    "signatureRoles": [
      "Kurul Başkanı",
      "Kurul Sekreteri",
      "Kurul Üyeleri",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "none",
    "showRisk": false,
    "fields": [
      {
        "key": "effectiveDate",
        "label": "Yürürlük tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "scope",
        "label": "Kapsam ve uygulanan birimler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "membersStructure",
        "label": "Kurulun oluşumu ve üyeler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "meetingFrequency",
        "label": "Toplantı sıklığı ve çağrı yöntemi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "agendaDecision",
        "label": "Gündem, oylama ve karar usulü",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "recordsAnnouncement",
        "label": "Tutanak, duyuru ve arşiv yöntemi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "emergencyMeeting",
        "label": "Olağanüstü toplantı usulü",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "workplaceRules",
        "label": "İşyerine özgü hükümler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "İş Sağlığı ve Güvenliği Kurulları Hakkında Yönetmelik ve ÇSGB Kurullar Çalışma Rehberi Ek-1",
    "classification": "Kurul yönetim dokümanı"
  },
  "training_plan": {
    "label": "İSG Eğitim Planı",
    "formCode": "İSG-EPL",
    "purpose": "Çalışan eğitimlerini hedef grup, konu, süre, yöntem, eğitici ve değerlendirme yöntemiyle planlamak.",
    "mandatorySections": [
      "Plan dönemi",
      "İhtiyaç analizi",
      "Hedef gruplar",
      "Eğitim türleri",
      "Konu ve süreler",
      "Yöntem ve ortam",
      "Eğiticiler",
      "Tarih / vardiya planı",
      "Ölçme değerlendirme",
      "Kayıt ve güncelleme"
    ],
    "signatureRoles": [
      "İSG Uzmanı",
      "İşyeri Hekimi",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "none",
    "showRisk": false,
    "fields": [
      {
        "key": "planYear",
        "label": "Plan yılı",
        "type": "number",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "needsAnalysis",
        "label": "Eğitim ihtiyaç analizi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "targetGroups",
        "label": "Hedef çalışan grupları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "trainingTypes",
        "label": "Eğitim türleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "İşe başlama, temel, ilave, bilgi yenileme, işe/işyerine özgü…",
        "full": true
      },
      {
        "key": "subjectsDurations",
        "label": "Konu başlıkları ve süreleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Her satır: konu | süre | hedef grup",
        "full": true
      },
      {
        "key": "deliveryMethod",
        "label": "Eğitim şekli / yöntemi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "trainers",
        "label": "Eğiticiler ve uzmanlıkları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "schedule",
        "label": "Tarih, vardiya ve grup planı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "evaluationMethod",
        "label": "Ölçme ve değerlendirme yöntemi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "updateTriggers",
        "label": "Planı güncelleme koşulları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "02.04.2026 tarihli Çalışanların İSG Eğitimleri Yönetmeliği ve ÇSGB Uygulama Rehberi",
    "classification": "Mevzuat ve güncel Bakanlık rehberine dayalı plan"
  },
  "training_minutes": {
    "label": "Eğitim Katılım ve Değerlendirme Tutanağı",
    "formCode": "İSG-EKT",
    "purpose": "Yüz yüze veya uygulamalı eğitimin yerini, tarihini, konularını, süresini, eğiticisini ve katılımcı imzalarını kayıt altına almak.",
    "mandatorySections": [
      "Eğitim bilgileri",
      "Eğitim türü ve şekli",
      "Konu ve süreler",
      "Eğitici bilgileri",
      "Katılımcı listesi ve imzalar",
      "Ölçme / değerlendirme",
      "Ekler"
    ],
    "signatureRoles": [
      "Eğitici",
      "Katılımcılar",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "none",
    "showRisk": false,
    "fields": [
      {
        "key": "trainingDate",
        "label": "Eğitim tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "trainingPlace",
        "label": "Eğitim yeri / platformu",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "trainingType",
        "label": "Eğitim türü",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "İşe başlama eğitimi",
          "Temel eğitim",
          "İlave eğitim",
          "Bilgi yenileme eğitimi",
          "İşe / işyerine özgü eğitim",
          "Diğer"
        ]
      },
      {
        "key": "deliveryMethod",
        "label": "Eğitim şekli",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Yüz yüze",
          "Uzaktan",
          "Karma",
          "Uygulamalı"
        ]
      },
      {
        "key": "duration",
        "label": "Toplam süre",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "trainer",
        "label": "Eğiticinin adı, unvanı ve uzmanlığı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "topics",
        "label": "Konu başlıkları ve süre dağılımı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "participants",
        "label": "Katılımcılar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Her satır: ad-soyad | görev | imza alanı",
        "full": true
      },
      {
        "key": "assessment",
        "label": "Ölçme / değerlendirme yöntemi ve sonuçları",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "attachments",
        "label": "Ekler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "placeholder": "Sunum, sınav, uygulama formu vb.",
        "full": true
      }
    ],
    "sourceBasis": "2026 Çalışanların İSG Eğitimleri Yönetmeliği Madde 17; ÇSGB Uygulama Rehberi",
    "classification": "Katılım ve eğitim kaydı"
  },
  "training_certificate": {
    "label": "Temel Eğitim Belgesi",
    "formCode": "İSG-TEB",
    "purpose": "Çalışanın tamamladığı temel eğitimi; eğitim türü, şekli, süresi, eğitici ve konu dağılımıyla belgelemek.",
    "mandatorySections": [
      "Çalışan bilgileri",
      "Eğitimin tarihi ve düzenlenme tarihi",
      "Eğitim türü",
      "Eğitim şekli",
      "Toplam süre",
      "Eğitici bilgileri",
      "İşveren bilgileri",
      "Konu ve süre tablosu",
      "İmzalar"
    ],
    "signatureRoles": [
      "Eğitici / Eğiticiler",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "none",
    "showRisk": false,
    "fields": [
      {
        "key": "employeeName",
        "label": "Çalışanın adı soyadı",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "employeeTitle",
        "label": "Görevi / unvanı",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "trainingDate",
        "label": "Eğitimin tamamlandığı tarih",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "issueDate",
        "label": "Belge düzenleme tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "trainingType",
        "label": "Eğitimin türü",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "İlk defa verilen temel eğitim",
          "Tekrar verilen temel eğitim"
        ]
      },
      {
        "key": "deliveryMethod",
        "label": "Eğitimin şekli",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Yüz yüze",
          "Uzaktan",
          "Karma"
        ]
      },
      {
        "key": "totalDuration",
        "label": "Toplam eğitim süresi",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "trainers",
        "label": "Eğiticilerin adı, unvanı ve uzmanlığı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "topicsDurations",
        "label": "Eğitim konuları ve süreleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "placeholder": "Her satır: ana konu / alt konu | süre",
        "full": true
      }
    ],
    "sourceBasis": "2026 Çalışanların İSG Eğitimleri Yönetmeliği ve ÇSGB Uygulama Rehberi Ek-2 örneği",
    "classification": "Güncel Bakanlık rehberinde örnek belge"
  },
  "toolbox": {
    "label": "İşbaşı / Toolbox Konuşma Formu",
    "formCode": "İSG-İBK",
    "purpose": "İşe başlamadan önce günlük riskleri, güvenli yöntemleri ve ekip katılımını kısa toplantıyla kayıt altına almak.",
    "mandatorySections": [
      "Toplantı bilgileri",
      "İş / ekip",
      "Günün tehlikeleri",
      "Güvenli çalışma yöntemi",
      "KKD ve ekipman",
      "Acil durum bilgisi",
      "Soru / geri bildirim",
      "Katılımcı imzaları"
    ],
    "signatureRoles": [
      "Konuşmayı Yapan",
      "Ekip Sorumlusu",
      "Katılımcılar"
    ],
    "imageMode": "optional",
    "showRisk": false,
    "fields": [
      {
        "key": "talkDate",
        "label": "Tarih",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "talkTime",
        "label": "Saat",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "location",
        "label": "Yer",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "team",
        "label": "Ekip / vardiya",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "presenter",
        "label": "Konuşmayı yapan",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "subject",
        "label": "Konu / yapılacak iş",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "dailyHazards",
        "label": "Günün tehlikeleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "safeMethods",
        "label": "Güvenli çalışma yöntemi ve kontroller",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "ppeEquipment",
        "label": "KKD ve ekipman",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "emergencyInfo",
        "label": "Acil durum / toplanma bilgisi",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "questions",
        "label": "Çalışan soru ve önerileri",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "participants",
        "label": "Katılımcılar ve imza alanı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "İşyerine ve işe özgü bilgilendirme / eğitim yükümlülükleri",
    "classification": "Kısa işbaşı bilgilendirme kaydı"
  },
  "instruction": {
    "label": "İSG Talimatı",
    "formCode": "İSG-TLM",
    "purpose": "Belirli bir iş, ekipman veya alan için güvenli çalışma kurallarını açık ve uygulanabilir biçimde tanımlamak.",
    "mandatorySections": [
      "Amaç",
      "Kapsam",
      "Dayanak ve ilgili dokümanlar",
      "Tanımlar",
      "Sorumluluklar",
      "İşe başlamadan önce",
      "Çalışma sırasındaki kurallar",
      "Yasaklar",
      "KKD",
      "Acil durum ve arıza",
      "İş bitimi",
      "Revizyon ve tebliğ"
    ],
    "signatureRoles": [
      "Hazırlayan",
      "Kontrol Eden",
      "Onaylayan"
    ],
    "imageMode": "optional",
    "showRisk": false,
    "fields": [
      {
        "key": "instructionTitle",
        "label": "Talimatın adı",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "purpose",
        "label": "Amaç",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "scope",
        "label": "Kapsam; iş, ekipman ve çalışanlar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "responsibilities",
        "label": "Sorumluluklar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "preStart",
        "label": "İşe başlamadan önce yapılacaklar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "workRules",
        "label": "Çalışma sırasındaki güvenlik kuralları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "prohibitions",
        "label": "Yasak davranışlar",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "ppe",
        "label": "Gerekli KKD",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "emergencyFault",
        "label": "Acil durum, arıza ve durdurma koşulları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "completion",
        "label": "İş bitiminde yapılacaklar",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "revisionInfo",
        "label": "Revizyon / değişiklik bilgisi",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "İşe, ekipmana ve risk değerlendirmesine dayalı işyeri talimatı",
    "classification": "İşyeri iç talimat"
  },
  "emergency_drill": {
    "label": "Acil Durum Tatbikat Raporu",
    "formCode": "İSG-ATR",
    "purpose": "Tatbikat senaryosunu, zamanlamayı, ekiplerin ve tahliyenin performansını, aksaklıkları ve iyileştirmeleri kayıt altına almak.",
    "mandatorySections": [
      "Tatbikat bilgileri",
      "Senaryo ve amaç",
      "Katılımcılar ve ekipler",
      "Kronoloji ve süreler",
      "Alarm / haberleşme",
      "Tahliye ve sayım",
      "Ekip müdahaleleri",
      "Olumlu gözlemler",
      "Aksaklıklar",
      "Faaliyet planı",
      "Plan revizyon ihtiyacı"
    ],
    "signatureRoles": [
      "Tatbikat Koordinatörü",
      "Ekip Sorumluları",
      "İSG Uzmanı",
      "İşveren / İşveren Vekili"
    ],
    "imageMode": "recommended",
    "showRisk": false,
    "fields": [
      {
        "key": "drillDate",
        "label": "Tatbikat tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "startTime",
        "label": "Başlangıç saati",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "endTime",
        "label": "Bitiş saati",
        "type": "time",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "scenario",
        "label": "Tatbikat senaryosu",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "objectives",
        "label": "Amaç ve başarı ölçütleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "coordinatorTeams",
        "label": "Koordinatör ve ekipler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "participants",
        "label": "Katılımcılar / tahliye edilen kişi sayısı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "timeline",
        "label": "Kronoloji; alarm, müdahale, tahliye ve sayım süreleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "communication",
        "label": "Alarm ve haberleşme değerlendirmesi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "evacuation",
        "label": "Tahliye, toplanma ve sayım sonucu",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "teamPerformance",
        "label": "Ekiplerin müdahale performansı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "positives",
        "label": "Olumlu gözlemler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "deficiencies",
        "label": "Aksaklık ve eksiklikler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "actions",
        "label": "İyileştirme faaliyetleri",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "planRevision",
        "label": "Acil durum planı revizyon ihtiyacı",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "İşyerlerinde Acil Durumlar Hakkında Yönetmelik ve ÇSGB Acil Durum Planı Hazırlama Rehberi",
    "classification": "Tatbikat ve iyileştirme kaydı"
  },
  "employee_representative_assignment": {
    "label": "Çalışan Temsilcisi Görevlendirme / Seçim Tutanağı",
    "formCode": "İSG-ÇTG",
    "purpose": "Çalışan temsilcisinin seçim veya atama sürecini, görev alanını ve tebliğini kayıt altına almak.",
    "mandatorySections": [
      "İşyeri ve çalışan sayısı",
      "Seçim / atama yöntemi",
      "Adaylar ve sonuç",
      "Görevlendirilen temsilci / temsilciler",
      "Görev süresi ve alanı",
      "Tebliğ ve duyuru",
      "İmzalar"
    ],
    "signatureRoles": [
      "İşveren / İşveren Vekili",
      "Seçim Kurulu / Tutanak Düzenleyenler",
      "Çalışan Temsilcisi"
    ],
    "imageMode": "none",
    "showRisk": false,
    "fields": [
      {
        "key": "employeeCount",
        "label": "Toplam çalışan sayısı",
        "type": "number",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "method",
        "label": "Belirleme yöntemi",
        "type": "select",
        "required": true,
        "group": "Belge Bilgileri",
        "options": [
          "Seçim",
          "Atama"
        ]
      },
      {
        "key": "processDate",
        "label": "Seçim / atama tarihi",
        "type": "date",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "candidatesResults",
        "label": "Adaylar, oylar ve sonuçlar",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "representatives",
        "label": "Görevlendirilen asıl / destek elemanları",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "termScope",
        "label": "Görev süresi ve temsil alanı",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "announcement",
        "label": "Çalışanlara duyuru yöntemi ve tarihi",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "6331 sayılı İş Sağlığı ve Güvenliği Kanunu çalışan temsilcisi hükümleri",
    "classification": "Görevlendirme / seçim kaydı"
  },
  "custom": {
    "label": "Özel Belge",
    "formCode": "İSG-ÖZL",
    "purpose": "İşyerine özgü bir İSG kaydı oluşturmak.",
    "mandatorySections": [
      "Amaç ve kapsam",
      "Belgeye özgü kayıtlar",
      "Sorumluluklar",
      "Değerlendirme / sonuç",
      "İmza ve onay"
    ],
    "signatureRoles": [
      "Hazırlayan",
      "Kontrol Eden",
      "Onaylayan"
    ],
    "imageMode": "optional",
    "showRisk": false,
    "fields": [
      {
        "key": "documentSubject",
        "label": "Belgenin konusu",
        "type": "text",
        "required": true,
        "group": "Belge Bilgileri"
      },
      {
        "key": "purposeScope",
        "label": "Amaç ve kapsam",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "requiredContent",
        "label": "Belgede bulunması gereken bilgiler",
        "type": "textarea",
        "required": true,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "records",
        "label": "Kullanılacak kayıt ve veriler",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      },
      {
        "key": "responsibilities",
        "label": "Sorumlular ve onay düzeni",
        "type": "textarea",
        "required": false,
        "group": "Belge Bilgileri",
        "full": true
      }
    ],
    "sourceBasis": "Kullanıcı tanımı ve işyeri doküman yönetim sistemi",
    "classification": "Özel işyeri kaydı"
  }
};

export function getDocumentProfile(type) { return DOCUMENT_PROFILES[type] || DOCUMENT_PROFILES.custom; }
