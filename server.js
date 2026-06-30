import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { DOCUMENT_PROFILES, getDocumentProfile } from "./public/document-profiles.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

const port = Number(process.env.PORT || 3000);
const model = process.env.MISTRAL_MODEL || "mistral-small-latest";
const mistralApiUrl = process.env.MISTRAL_API_URL || "https://api.mistral.ai/v1/chat/completions";
const requestTimeoutMs = Number(process.env.MISTRAL_TIMEOUT_MS || (process.env.NETLIFY ? 55000 : 120000));

app.disable("x-powered-by");
app.use(express.json({ limit: "45mb" }));
app.use(
  express.static(path.join(__dirname, "public"), {
    extensions: ["html"],
    maxAge: "1h"
  })
);

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    provider: "Mistral AI",
    aiConfigured: Boolean(process.env.MISTRAL_API_KEY),
    model
  });
});


const documentStandards = {
  risk_assessment: {
    formCode: "İSG-RD",
    purpose: "İşyerindeki tehlikeleri, riskleri, mevcut kontrolleri ve alınacak tedbirleri kayıt altına almak.",
    mandatorySections: ["Amaç ve kapsam", "Risk değerlendirmesi ekibi", "Kullanılan yöntem", "Tehlike ve risk kayıtları", "Kontrol tedbirleri ve sorumlular", "İzleme ve yenileme"],
    signatureRoles: ["Risk Değerlendirmesi Ekibi", "İşveren / İşveren Vekili"]
  },
  dof: {
    formCode: "İSG-DÖF",
    purpose: "Tespit edilen uygunsuzluğun giderilmesini, sorumlu ve termin bilgilerinin izlenmesini ve kapatılmasını sağlamak.",
    mandatorySections: ["Uygunsuzluğun tanımı", "Objektif kanıt", "Muhtemel neden", "Acil düzeltme", "Düzeltici ve önleyici faaliyet", "Etkinlik kontrolü ve kapatma"],
    signatureRoles: ["Tespiti Yapan", "Bölüm Sorumlusu", "İSG Uzmanı", "İşveren / İşveren Vekili"]
  },
  site_inspection: {
    formCode: "İSG-SDR",
    purpose: "Saha denetiminde tespit edilen uygunluk ve uygunsuzlukları kayıt altına almak.",
    mandatorySections: ["Denetimin kapsamı", "Tespitler", "Uygunsuzluklar", "Alınması gereken tedbirler", "Takip ve kapatma"],
    signatureRoles: ["Denetimi Yapan", "Bölüm Sorumlusu", "İSG Uzmanı"]
  },
  nonconformity: {
    formCode: "İSG-UTT",
    purpose: "Mevzuat, talimat veya işyeri kuralına aykırı durumun resmî kaydını oluşturmak.",
    mandatorySections: ["Uygunsuzluğun yeri ve tarihi", "Uygunsuzluğun tanımı", "Dayanak / kriter", "Geçici önlem", "Kalıcı faaliyet", "Kapatma kontrolü"],
    signatureRoles: ["Tespiti Yapan", "Tebellüğ Eden / Bölüm Sorumlusu", "İşveren / İşveren Vekili"]
  },
  hazard_notification: {
    formCode: "İSG-TBF",
    purpose: "Çalışanlar veya ilgililer tarafından bildirilen tehlikeli durumu kayıt altına almak ve izlemek.",
    mandatorySections: ["Bildirim bilgileri", "Tehlikenin tanımı", "Etkilenebilecek kişiler", "İlk tedbir", "Değerlendirme", "Sonuç ve kapatma"],
    signatureRoles: ["Bildiren", "Değerlendiren", "Bölüm Sorumlusu"]
  },
  near_miss: {
    formCode: "İSG-RK",
    purpose: "Yaralanma veya hasarla sonuçlanmayan ancak sonuçlanma potansiyeli bulunan olayı incelemek.",
    mandatorySections: ["Olay bilgileri", "Olayın açıklaması", "Muhtemel sonuçlar", "Doğrudan ve kök nedenler", "Acil tedbirler", "Düzeltici faaliyetler"],
    signatureRoles: ["Bildirimi Yapan", "İnceleme Ekibi", "İşveren / İşveren Vekili"]
  },
  incident_investigation: {
    formCode: "İSG-OİR",
    purpose: "İSG olayını sistematik biçimde incelemek, nedenleri ve önleyici faaliyetleri belirlemek.",
    mandatorySections: ["Olay bilgileri", "Olay yeri ve deliller", "Tanık / ilgili kişi bilgileri", "Olay dizisi", "Doğrudan nedenler", "Kök nedenler", "Faaliyet planı"],
    signatureRoles: ["İnceleme Ekibi", "İSG Uzmanı", "İşveren / İşveren Vekili"]
  },
  accident_preliminary: {
    formCode: "İSG-İKÖ",
    purpose: "İş kazasına ilişkin ilk bulguları ve alınan acil tedbirleri kayıt altına almak.",
    mandatorySections: ["Kazaya uğrayan kişi bilgileri", "Kaza tarihi, saati ve yeri", "Olayın ilk anlatımı", "Yaralanma / hasar bilgileri", "Tanıklar", "Acil tedbirler", "İlk neden değerlendirmesi"],
    signatureRoles: ["Tutanağı Düzenleyenler", "İSG Uzmanı", "İşveren / İşveren Vekili"]
  },
  work_permit: {
    formCode: "İSG-ÇİF",
    purpose: "Özel risk taşıyan bir işin belirlenmiş güvenlik koşulları altında yürütülmesine izin vermek.",
    mandatorySections: ["İşin tanımı ve yeri", "İzin başlangıç ve bitiş zamanı", "Tehlikeler", "Enerji izolasyonları", "Alınacak tedbirler", "KKD", "İşe başlama onayı", "İş bitimi ve izin kapatma"],
    signatureRoles: ["İzin Veren", "İşi Yapan Ekip Sorumlusu", "İSG Kontrolü", "İzin Kapatma"]
  },
  hot_work: {
    formCode: "İSG-SÇİ",
    purpose: "Kıvılcım, alev veya ısı oluşturan çalışmaları yangın ve patlama tedbirleriyle kontrol etmek.",
    mandatorySections: ["İşin yeri ve süresi", "Yanıcı maddelerin uzaklaştırılması", "Gaz ölçümü / havalandırma", "Yangın söndürme ekipmanı", "Yangın gözcüsü", "İzolasyonlar", "İş sonrası yangın kontrolü"],
    signatureRoles: ["İzin Veren", "İşi Yapan", "Yangın Gözcüsü", "İzin Kapatma"]
  },
  height_work: {
    formCode: "İSG-YÇİ",
    purpose: "Yüksekte çalışmanın güvenli erişim, toplu koruma, düşüş durdurma ve kurtarma şartlarını doğrulamak.",
    mandatorySections: ["Çalışma yeri ve yüksekliği", "Erişim sistemi", "Toplu koruma", "Düşmeye karşı KKD", "Ankraj / yaşam hattı", "Hava koşulları", "Kurtarma planı", "İzin kapatma"],
    signatureRoles: ["İzin Veren", "Ekip Sorumlusu", "İSG Uzmanı", "İzin Kapatma"]
  },
  confined_space: {
    formCode: "İSG-KAİ",
    purpose: "Kapalı alana giriş öncesi atmosfer, izolasyon, gözetim ve kurtarma şartlarını doğrulamak.",
    mandatorySections: ["Kapalı alan tanımı", "Enerji ve hat izolasyonları", "Atmosfer ölçümleri", "Havalandırma", "Giriş ekibi", "Gözcü", "Haberleşme", "Kurtarma düzeni", "İzin kapatma"],
    signatureRoles: ["İzin Veren", "Giriş Sorumlusu", "Gözcü", "Gaz Ölçümünü Yapan", "İzin Kapatma"]
  },
  electrical_work: {
    formCode: "İSG-EÇİ",
    purpose: "Elektrik çalışmalarında enerjisiz çalışma, kilitleme-etiketleme ve yetkilendirme şartlarını doğrulamak.",
    mandatorySections: ["Çalışma kapsamı", "Enerji kesme noktaları", "Gerilimsizlik kontrolü", "Kilitleme ve etiketleme", "Topraklama / kısa devre", "Yaklaşma mesafeleri", "Yetkili personel", "Enerji verme onayı"],
    signatureRoles: ["İzin Veren", "Elektrik Yetkilisi", "İşi Yapan Ekip Sorumlusu", "Enerji Verme Onayı"]
  },
  lifting_plan: {
    formCode: "İSG-KOP",
    purpose: "Kaldırma operasyonunun yük, ekipman, zemin, sapanlama ve haberleşme yönünden güvenli planlanmasını sağlamak.",
    mandatorySections: ["Yük bilgileri", "Kaldırma ekipmanı", "Kapasite ve çalışma yarıçapı", "Zemin / denge", "Sapan ve aksesuarlar", "Operatör ve işaretçi", "Yasak alan", "Operasyon sırası", "Acil durum"],
    signatureRoles: ["Planı Hazırlayan", "Operatör", "İşaretçi / Sapancı", "İzin Veren"]
  },
  excavation: {
    formCode: "İSG-KZİ",
    purpose: "Kazı çalışmalarında göçük, altyapı, erişim, çevreleme ve su risklerini kontrol etmek.",
    mandatorySections: ["Kazının yeri ve ölçüleri", "Yeraltı tesisat kontrolü", "Şev / iksa", "Erişim ve çıkış", "Malzeme ve araç mesafesi", "Su kontrolü", "Çevreleme", "Günlük kontrol", "İzin kapatma"],
    signatureRoles: ["İzin Veren", "Kazı Sorumlusu", "İSG Uzmanı", "İzin Kapatma"]
  },
  ppe_control: {
    formCode: "İSG-KKD",
    purpose: "Kişisel koruyucu donanımların uygunluk, kullanım, bakım ve değişim durumunu kayıt altına almak.",
    mandatorySections: ["İş / risk", "Gerekli KKD", "Mevcut KKD", "Uygunluk ve kondisyon", "Kullanım gözlemi", "Düzeltici işlem"],
    signatureRoles: ["Kontrolü Yapan", "Çalışan / Kullanıcı", "Bölüm Sorumlusu"]
  },
  equipment_control: {
    formCode: "İSG-EKF",
    purpose: "İş ekipmanının saha kullanım koşullarını ve görünür güvenlik unsurlarını kontrol etmek.",
    mandatorySections: ["Ekipman kimliği", "Operatör yetkinliği", "Koruyucular", "Acil durdurma", "Elektrik / hidrolik durum", "Periyodik kontrol", "Bakım", "Sonuç"],
    signatureRoles: ["Kontrolü Yapan", "Operatör", "Bölüm Sorumlusu"]
  },
  fire_control: {
    formCode: "İSG-YGK",
    purpose: "Yangın önleme, algılama, söndürme ve tahliye koşullarını kontrol etmek.",
    mandatorySections: ["Kaçış yolları", "Acil çıkışlar", "Söndürme cihazları", "Algılama ve alarm", "Yanıcı madde düzeni", "Elektrik kaynakları", "Ekipler ve tatbikat", "Düzeltici faaliyetler"],
    signatureRoles: ["Kontrolü Yapan", "Yangın Ekip Sorumlusu", "İşveren / İşveren Vekili"]
  },
  emergency_control: {
    formCode: "İSG-ADK",
    purpose: "İşyerinin acil durumlara hazırlık seviyesini ve ekip/ekipman yeterliliğini kontrol etmek.",
    mandatorySections: ["Acil durum senaryoları", "Görevlendirmeler", "İletişim listeleri", "Toplanma alanı", "Tahliye düzeni", "Ekipman", "Eğitim ve tatbikat", "Eksiklikler"],
    signatureRoles: ["Kontrolü Yapan", "Acil Durum Koordinatörü", "İşveren / İşveren Vekili"]
  },
  chemical_control: {
    formCode: "İSG-KMK",
    purpose: "Kimyasalların envanter, etiket, güvenlik bilgi formu, depolama ve maruziyet kontrollerini kayıt altına almak.",
    mandatorySections: ["Kimyasal envanteri", "Etiketleme", "Güvenlik bilgi formları", "Uyumlu depolama", "Havalandırma", "Dökülme kontrolü", "KKD", "Atık yönetimi", "Faaliyetler"],
    signatureRoles: ["Kontrolü Yapan", "Kimyasal Sorumlusu", "İSG Uzmanı"]
  },
  electrical_control: {
    formCode: "İSG-EGK",
    purpose: "Elektrik tesisatı ve ekipmanlarında görünür güvenlik koşullarını kontrol etmek.",
    mandatorySections: ["Pano ve muhafazalar", "Kablo ve prizler", "Topraklama", "Kaçak akım koruması", "Etiketleme ve erişim", "Geçici tesisat", "Periyodik kontrol", "Faaliyetler"],
    signatureRoles: ["Kontrolü Yapan", "Elektrik Sorumlusu", "İSG Uzmanı"]
  },
  ergonomic_control: {
    formCode: "İSG-ERG",
    purpose: "Çalışma duruşu, kuvvet, tekrarlama, taşıma ve iş istasyonu risklerini değerlendirmek.",
    mandatorySections: ["İşin tanımı", "Çalışma duruşları", "Yük / kuvvet", "Tekrarlama", "İş istasyonu", "Çevresel koşullar", "Çalışan görüşü", "İyileştirmeler"],
    signatureRoles: ["Değerlendiren", "Çalışan Temsilcisi", "Bölüm Sorumlusu"]
  },
  hygiene_control: {
    formCode: "İSG-HDK",
    purpose: "İşyeri hijyeni, temizlik, atık, sosyal alan ve genel düzen şartlarını kontrol etmek.",
    mandatorySections: ["Çalışma alanları", "Geçiş yolları", "Atıklar", "Lavabo ve tuvaletler", "Yemekhane / dinlenme alanı", "Havalandırma", "Haşere kontrolü", "Faaliyetler"],
    signatureRoles: ["Kontrolü Yapan", "İdari İşler Sorumlusu", "Bölüm Sorumlusu"]
  },
  contractor_control: {
    formCode: "İSG-AİD",
    purpose: "Alt işveren veya taşeronun işe başlamadan önce ve çalışma süresince İSG yeterliliğini değerlendirmek.",
    mandatorySections: ["Firma ve iş kapsamı", "Çalışan listesi ve yetkinlik", "Risk değerlendirmesi ve yöntem", "Eğitimler", "Sağlık uygunluğu", "Ekipman belgeleri", "KKD", "Saha kuralları", "Uygunsuzluklar"],
    signatureRoles: ["Ana İşveren Yetkilisi", "Alt İşveren Yetkilisi", "İSG Uzmanı"]
  },
  annual_plan: {
    formCode: "İSG-YÇP",
    purpose: "Yıl içinde yürütülecek İSG faaliyetlerini sorumlu, dönem ve hedefleriyle planlamak.",
    mandatorySections: ["Yıllık hedefler", "Risk değerlendirmesi faaliyetleri", "Eğitimler", "Sağlık gözetimi", "Saha kontrolleri", "Acil durum çalışmaları", "Kurul faaliyetleri", "Ölçüm ve periyodik kontroller", "İzleme"],
    signatureRoles: ["İSG Uzmanı", "İşyeri Hekimi", "İşveren / İşveren Vekili"]
  },
  annual_evaluation: {
    formCode: "İSG-YDR",
    purpose: "Yıl içinde gerçekleştirilen İSG faaliyetlerini, performansı ve sonraki yıl ihtiyaçlarını değerlendirmek.",
    mandatorySections: ["Genel bilgiler", "Gerçekleşen faaliyetler", "Kaza ve ramak kala verileri", "Eğitimler", "Sağlık gözetimi", "Ölçüm ve kontroller", "DÖF durumu", "Hedef gerçekleşmeleri", "Sonraki yıl önerileri"],
    signatureRoles: ["İSG Uzmanı", "İşyeri Hekimi", "İşveren / İşveren Vekili"]
  },
  committee_minutes: {
    formCode: "İSG-KTT",
    purpose: "İSG kurulu gündemini, görüşmeleri, kararları, sorumluları ve terminleri kayıt altına almak.",
    mandatorySections: ["Toplantı bilgileri", "Katılımcılar", "Önceki kararların durumu", "Gündem", "Görüşülen konular", "Alınan kararlar", "Sorumlu ve termin", "Bir sonraki toplantı"],
    signatureRoles: ["Kurul Başkanı", "Kurul Sekreteri", "Kurul Üyeleri"]
  },
  training_plan: {
    formCode: "İSG-EPL",
    purpose: "Çalışanlara verilecek İSG eğitimlerini konu, hedef grup, süre ve eğitici bazında planlamak.",
    mandatorySections: ["Eğitim dönemi", "Hedef grup", "Eğitim konusu", "Amaç ve kapsam", "Süre", "Eğitici", "Yöntem", "Ölçme ve değerlendirme", "Planlanan tarih"],
    signatureRoles: ["Planı Hazırlayan", "İSG Uzmanı", "İşveren / İşveren Vekili"]
  },
  training_minutes: {
    formCode: "İSG-EKT",
    purpose: "Gerçekleştirilen İSG eğitiminin konu, süre, eğitici ve katılımcı kayıtlarını belgelemek.",
    mandatorySections: ["Eğitim bilgileri", "Eğitim konuları", "Eğitim süresi", "Eğitici bilgileri", "Katılımcı listesi", "Ölçme ve değerlendirme", "Ekler"],
    signatureRoles: ["Eğitici", "Katılımcılar", "İşveren / İşveren Vekili"]
  },
  toolbox: {
    formCode: "İSG-İBK",
    purpose: "İş öncesi kısa İSG bilgilendirmesinin konu ve katılım kaydını oluşturmak.",
    mandatorySections: ["İş / faaliyet", "Konuşma konusu", "Temel tehlikeler", "Alınacak tedbirler", "KKD", "Katılımcılar", "Çalışan görüşleri"],
    signatureRoles: ["Konuşmayı Yapan", "Ekip Sorumlusu", "Katılımcılar"]
  },
  instruction: {
    formCode: "İSG-TLM",
    purpose: "Bir işin veya ekipmanın güvenli çalışma kurallarını standartlaştırmak.",
    mandatorySections: ["Amaç", "Kapsam", "Sorumluluklar", "İşe başlamadan önce", "Çalışma sırasında", "İş bitiminde", "Yasaklar", "Acil durum", "Gerekli KKD"],
    signatureRoles: ["Hazırlayan", "Kontrol Eden", "Onaylayan"]
  },
  emergency_drill: {
    formCode: "İSG-ATR",
    purpose: "Acil durum tatbikatının senaryo, süre, katılım, gözlem ve iyileştirme sonuçlarını kayıt altına almak.",
    mandatorySections: ["Tatbikat senaryosu", "Tarih ve saat", "Katılımcılar", "Alarm ve tahliye süreleri", "Ekiplerin müdahalesi", "Toplanma ve sayım", "Gözlemler", "Aksaklıklar", "İyileştirme faaliyetleri"],
    signatureRoles: ["Tatbikat Koordinatörü", "Ekip Sorumluları", "İSG Uzmanı", "İşveren / İşveren Vekili"]
  },
  custom: {
    formCode: "İSG-ÖZL",
    purpose: "İşyeri ihtiyacına özel İSG kaydını oluşturmak.",
    mandatorySections: ["Amaç ve kapsam", "Uygulama / değerlendirme", "Kayıtlar", "Sorumluluklar", "Sonuç"],
    signatureRoles: ["Hazırlayan", "Kontrol Eden", "Onaylayan"]
  }
};

const nonFindingPatterns = [
  /analiz edilebilecek (bir )?(husus|bulgu|unsur) yok/i,
  /görsel(de|den) (bir )?bulgu (tespit edilemedi|bulunamadı|yok)/i,
  /fotoğraf(ta|larda) (bir )?bulgu (tespit edilemedi|bulunamadı|yok)/i,
  /görsel yetersiz/i,
  /fotoğraf yetersiz/i,
  /değerlendirilemedi/i,
  /analiz edilemedi/i,
  /yapay zek[âa]/i,
  /dil modeli/i,
  /model tarafından/i
];

function cleanOfficialText(value) {
  if (typeof value !== "string") return value;
  const trimmed = value.replace(/\s+/g, " ").trim();
  if (!trimmed || nonFindingPatterns.some((pattern) => pattern.test(trimmed))) {
    return "";
  }
  return trimmed
    .replace(/(TASLAK|Taslak|taslak)/g, "")
    .replace(/(?:yetkili )?uzman tarafından doğrulanmalıdır\.?/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function sanitizeOfficialResult(result, document) {
  const sanitized = { ...result };
  sanitized.documentTitle = cleanOfficialText(result?.documentTitle) || document?.typeLabel || "İSG Belgesi";
  sanitized.executiveSummary = cleanOfficialText(result?.executiveSummary);
  sanitized.overallAssessment = cleanOfficialText(result?.overallAssessment);
  sanitized.visualObservations = (Array.isArray(result?.visualObservations) ? result.visualObservations : [])
    .map((item) => ({
      imageIndex: item?.imageIndex,
      observationTitle: cleanOfficialText(item?.observationTitle),
      observedScene: cleanOfficialText(item?.observedScene)
    }))
    .filter((item) =>
      Number.isInteger(item.imageIndex) &&
      item.imageIndex > 0 &&
      [item.observationTitle, item.observedScene].filter(Boolean).join(" ").length >= 8
    );
  sanitized.imageFindings = (Array.isArray(result?.imageFindings) ? result.imageFindings : [])
    .map((finding) => ({
      ...finding,
      findingTitle: cleanOfficialText(finding?.findingTitle),
      visibleEvidence: cleanOfficialText(finding?.visibleEvidence),
      uncertainty: "",
      hazard: cleanOfficialText(finding?.hazard),
      possibleConsequences: cleanOfficialText(finding?.possibleConsequences),
      affectedPeople: cleanOfficialText(finding?.affectedPeople),
      recommendedAction: cleanOfficialText(finding?.recommendedAction)
    }))
    .filter((finding) =>
      Number.isInteger(finding.imageIndex) &&
      finding.imageIndex > 0 &&
      [finding.findingTitle, finding.visibleEvidence, finding.hazard, finding.possibleConsequences, finding.recommendedAction]
        .filter(Boolean).join(" ").length >= 12
    );
  sanitized.documentSections = (Array.isArray(result?.documentSections) ? result.documentSections : [])
    .map((section) => ({
      heading: cleanOfficialText(section?.heading),
      content: cleanOfficialText(section?.content)
    }))
    .filter((section) => section.heading && section.content);
  sanitized.actions = (Array.isArray(result?.actions) ? result.actions : [])
    .map((action) => ({
      ...action,
      action: cleanOfficialText(action?.action),
      responsible: cleanOfficialText(action?.responsible),
      verification: cleanOfficialText(action?.verification)
    }))
    .filter((action) => action.action);
  sanitized.legalReferences = (Array.isArray(result?.legalReferences) ? result.legalReferences : [])
    .map((item) => ({
      reference: cleanOfficialText(item?.reference),
      relevance: cleanOfficialText(item?.relevance),
      verificationNote: ""
    }))
    .filter((item) => item.reference);
  sanitized.missingInformation = [];
  sanitized.limitations = [];
  return sanitized;
}

const documentSchema = {
  title: "ISGDocument",
  type: "object",
  additionalProperties: false,
  properties: {
    documentTitle: { type: "string" },
    executiveSummary: { type: "string" },
    overallAssessment: { type: "string" },
    visualObservations: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          imageIndex: { type: "integer" },
          observationTitle: { type: "string" },
          observedScene: { type: "string" }
        },
        required: ["imageIndex", "observationTitle", "observedScene"]
      }
    },
    imageFindings: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          imageIndex: { type: "integer" },
          findingTitle: { type: "string" },
          visibleEvidence: { type: "string" },
          uncertainty: { type: "string" },
          hazard: { type: "string" },
          possibleConsequences: { type: "string" },
          affectedPeople: { type: "string" },
          recommendedAction: { type: "string" },
          priority: {
            type: "string",
            enum: ["Düşük", "Orta", "Yüksek", "Kritik"]
          }
        },
        required: [
          "imageIndex",
          "findingTitle",
          "visibleEvidence",
          "uncertainty",
          "hazard",
          "possibleConsequences",
          "affectedPeople",
          "recommendedAction",
          "priority"
        ]
      }
    },
    riskAssessment: {
      type: "object",
      additionalProperties: false,
      properties: {
        method: { type: "string" },
        probability: { type: "number" },
        frequency: { type: "number" },
        severity: { type: "number" },
        score: { type: "number" },
        level: { type: "string" },
        rationale: { type: "string" },
        residualRiskTarget: { type: "string" }
      },
      required: [
        "method",
        "probability",
        "frequency",
        "severity",
        "score",
        "level",
        "rationale",
        "residualRiskTarget"
      ]
    },
    documentSections: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          heading: { type: "string" },
          content: { type: "string" }
        },
        required: ["heading", "content"]
      }
    },
    actions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          action: { type: "string" },
          responsible: { type: "string" },
          targetDate: { type: "string" },
          priority: {
            type: "string",
            enum: ["Düşük", "Orta", "Yüksek", "Kritik"]
          },
          status: {
            type: "string",
            enum: ["Açık", "Planlandı", "Tamamlandı"]
          },
          verification: { type: "string" }
        },
        required: [
          "action",
          "responsible",
          "targetDate",
          "priority",
          "status",
          "verification"
        ]
      }
    },
    legalReferences: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          reference: { type: "string" },
          relevance: { type: "string" },
          verificationNote: { type: "string" }
        },
        required: ["reference", "relevance", "verificationNote"]
      }
    },
    missingInformation: {
      type: "array",
      items: { type: "string" }
    },
    limitations: {
      type: "array",
      items: { type: "string" }
    }
  },
  required: [
    "documentTitle",
    "executiveSummary",
    "overallAssessment",
    "visualObservations",
    "imageFindings",
    "riskAssessment",
    "documentSections",
    "actions",
    "legalReferences",
    "missingInformation",
    "limitations"
  ]
};

function isDataImage(value) {
  return (
    typeof value === "string" &&
    /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(value)
  );
}

function approximateDataUrlBytes(dataUrl) {
  const commaIndex = dataUrl.indexOf(",");
  if (commaIndex < 0) return 0;
  const base64 = dataUrl.slice(commaIndex + 1);
  return Math.floor((base64.length * 3) / 4);
}

function extractMessageText(content) {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .filter((part) => part && (part.type === "text" || typeof part.text === "string"))
    .map((part) => part.text || "")
    .join("");
}

function safeMistralError(status, payload) {
  const apiMessage =
    payload?.message ||
    payload?.error?.message ||
    payload?.detail?.[0]?.msg ||
    "Mistral AI isteği başarısız oldu.";

  if (status === 401 || status === 403) {
    return "Mistral API anahtarı geçersiz veya bu modele erişim yetkisi yok.";
  }
  if (status === 429) {
    return "Mistral kullanım limiti aşıldı. Kota ve ödeme ayarlarını kontrol edin.";
  }
  if (status >= 500) {
    return "Mistral AI hizmeti şu anda yanıt veremiyor. Bir süre sonra yeniden deneyin.";
  }
  return String(apiMessage).slice(0, 600);
}

export async function analyzeHandler(req, res) {
  try {
    if (!process.env.MISTRAL_API_KEY) {
      return res.status(503).json({
        error: "MISTRAL_API_KEY tanımlı değil. .env dosyasını yapılandırın."
      });
    }

    const { company, document, notes, riskInputs, images = [] } = req.body || {};

    if (!company?.name) {
      return res.status(400).json({ error: "İşyeri seçilmelidir." });
    }
    if (!document?.typeLabel) {
      return res.status(400).json({ error: "Belge türü seçilmelidir." });
    }
    if (
      !Array.isArray(images) ||
      images.length > 6 ||
      images.some((image) => !isDataImage(image))
    ) {
      return res.status(400).json({
        error: "En fazla 6 adet PNG, JPG, GIF veya WEBP görsel gönderilebilir."
      });
    }

    const oversizedImage = images.find(
      (image) => approximateDataUrlBytes(image) > 20 * 1024 * 1024
    );
    if (oversizedImage) {
      return res.status(400).json({
        error: "Her fotoğraf en fazla 20 MB olabilir."
      });
    }

    const standard = getDocumentProfile(document?.type);
    const documentData = req.body?.documentData || {};
    const missingRequired = (standard.fields || [])
      .filter((field) => field.required)
      .filter((field) => {
        const value = documentData[field.key];
        return value === undefined || value === null || String(value).trim() === "";
      });
    if (missingRequired.length) {
      return res.status(400).json({
        error: `Eksik zorunlu alanlar: ${missingRequired.map((field) => field.label).join(", ")}`
      });
    }
    if (standard.imageMode === "required" && images.length === 0) {
      return res.status(400).json({ error: "Bu belge türü için en az bir fotoğraf eklenmelidir." });
    }

    const today = new Date().toISOString().slice(0, 10);
    const systemPrompt = `
Sen Türkiye'de iş sağlığı ve güvenliği kayıtlarını hazırlayan deneyimli bir dokümantasyon uzmanısın.
Görevin, seçilen belge türü için işyeri dosyasına konabilecek resmî yazışma ve form dilinde içerik üretmektir.

ZORUNLU KURALLAR:
1. Fotoğraf gönderilmişse ayrıntılı incele. Her fotoğraf için açıkça görülen unsurları, alanı, ekipmanı, yerleşimi, görülebilen işaretleri, düzen durumunu ve seçilebilen çalışma koşullarını visualObservations dizisinde nesnel olarak yaz. İlk fotoğraf 1'dir. Fotoğraf gönderilmemişse visualObservations ve imageFindings boş dizi olsun.
2. visualObservations alanında yalnızca gerçekten görülen şeyleri yaz. "Bulgu yok", "analiz edilemedi", "görsel yetersiz", "tespit yapılamadı" veya benzeri cümleler kullanma. Görsel çok yetersizse o fotoğraf için kayıt oluşturma.
3. imageFindings alanını yalnızca iş sağlığı ve güvenliği açısından anlamlı bulgular için kullan. Somut bir İSG bulgusu yoksa imageFindings boş olabilir; ancak visualObservations yine varsa doldur.
4. Her geçerli görsel bulguda dayandığın fotoğrafı imageIndex ile belirt.
5. Emin olmadığın bir hususu belge metnine taşıma; varsayım üretme. uncertainty alanını boş bırak.
6. Belge içinde "yapay zekâ", "model", "otomatik analiz", "taslak", "görsel analiz", "fotoğrafta görünmüyor" veya sistemin çalışma biçimini açıklayan ifadeler kullanma.
7. Fotoğraf yoksa visualObservations ve imageFindings boş dizi olsun ve belgeyi yalnızca kullanıcının verdiği kayıtlardan üret.
8. Tıbbi tanı, kusur oranı, hukuki sorumluluk veya resmî uygunluk kararı verme.
9. Madde numarasından emin değilsen madde numarası uydurma. Yalnızca ilgili mevzuatın doğru adını yaz.
10. Risk girdileri verilmişse Fine–Kinney hesabında probability × frequency × severity kullan ve kullanıcı değerlerini değiştirme.
11. Aşağıdaki belge profilindeki mandatorySections sırasını documentSections içinde aynen izle. Her bölümün içeriğini yalnızca işyeri profili ve belgeye özgü cevaplardan üret. Belge türünün yapısına uymayan genel saha değerlendirmesi bölümleri ekleme. Bilgi yoksa uydurma; boş bırakılabilecek alanı boş bırak.
12. Eksik bilgi, sınırlılık ve doğrulama uyarılarını resmî belge metnine yazma; missingInformation ve limitations dizilerini boş döndür.
13. Eylemler somut, ölçülebilir, sorumlu ve hedef tarih içerecek şekilde yazılsın. Gerçek isim yoksa kullanıcı girdisindeki sorumlu/bölüm bilgisini kullan.
14. Türkçe, sade, nesnel, üçüncü şahıs ve resmî kayıt dili kullan. Reklam veya sohbet dili kullanma.
15. Bugünün tarihi ${today}. Hedef tarihleri YYYY-MM-DD biçiminde yaz.
16. Yanıt yalnızca verilen JSON şemasına uyan JSON nesnesi olmalıdır.

SEÇİLEN BELGE STANDARDI:
${JSON.stringify(standard, null, 2)}
`;

    const userText = `
Aşağıdaki işyeri, belge, saha ve risk bilgilerini kullanarak belgeyi oluştur.

İŞYERİ PROFİLİ:
${JSON.stringify(company, null, 2)}

BELGE:
${JSON.stringify(document, null, 2)}

BELGE FORM STANDARDI:
${JSON.stringify(standard, null, 2)}

ORTAK / GERİYE DÖNÜK ALANLAR:
${JSON.stringify(notes, null, 2)}

BELGEYE ÖZGÜ SORULARIN CEVAPLARI:
${JSON.stringify(documentData, null, 2)}

KULLANICI RİSK GİRDİLERİ:
${JSON.stringify(riskInputs, null, 2)}

Belge türü "Özel belge" ise customName ve customPurpose alanlarını esas al.
`;

    const userContent = [{ type: "text", text: userText }];
    for (const image of images) {
      userContent.push({ type: "image_url", image_url: image });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), requestTimeoutMs);

    let mistralResponse;
    try {
      mistralResponse = await fetch(mistralApiUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.MISTRAL_API_KEY}`,
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userContent }
          ],
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "isg_document",
              description: "Fotoğraf ve saha bilgilerine dayalı İSG belge taslağı",
              schema: documentSchema,
              strict: true
            }
          },
          temperature: 0.1,
          max_tokens: 12000,
          safe_prompt: true
        }),
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeout);
    }

    const responsePayload = await mistralResponse.json().catch(() => ({}));
    if (!mistralResponse.ok) {
      return res.status(mistralResponse.status).json({
        error: safeMistralError(mistralResponse.status, responsePayload)
      });
    }

    const rawContent = extractMessageText(
      responsePayload?.choices?.[0]?.message?.content
    );

    if (!rawContent) {
      return res.status(502).json({
        error: "Mistral AI boş yanıt döndürdü."
      });
    }

    let result;
    try {
      result = JSON.parse(rawContent);
    } catch {
      return res.status(502).json({
        error: "Mistral AI yanıtı JSON olarak ayrıştırılamadı."
      });
    }

    result = sanitizeOfficialResult(result, document);

    return res.json({
      result,
      provider: "Mistral AI",
      model: responsePayload.model || model,
      generatedAt: new Date().toISOString(),
      usage: responsePayload.usage || null
    });
  } catch (error) {
    console.error("Mistral analysis error:", error);

    if (error?.name === "AbortError") {
      return res.status(504).json({
        error: "Mistral AI isteği zaman aşımına uğradı. Fotoğraf sayısını veya boyutunu azaltın."
      });
    }

    return res.status(500).json({
      error: "Analiz sırasında beklenmeyen bir bağlantı hatası oluştu."
    });
  }
}

app.post("/api/analyze", analyzeHandler);

app.use((_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

export default app;

const isDirectRun = Boolean(process.argv[1]) && path.resolve(process.argv[1]) === __filename;
if (isDirectRun) {
  app.listen(port, () => {
    console.log(`İSGFlow Mistral çalışıyor: http://localhost:${port}`);
    console.log(`Sağlayıcı: Mistral AI`);
    console.log(`Model: ${model}`);
  });
}
