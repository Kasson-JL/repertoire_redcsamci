import React, { useState, useMemo } from 'react';
import { 
  Search, MapPin, Mail, Phone, User, Users, Briefcase, 
  Filter, Download, Info, Sparkles, Send, Volume2, 
  X, Loader2, ClipboardCheck
} from 'lucide-react';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
const modelId = "gemini-2.5-flash-preview-09-2025";
const ttsModelId = "gemini-2.5-flash-preview-tts";

const rawData = [
  { localite: "Non spécifiée", nom: "AKRESSE", prenoms: "Ahou Lazare", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707652229", email: "akresselazare@yahoo.fr" },
  { localite: "Non spécifiée", nom: "AYEMOU", prenoms: "Ahoure Maurice", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0777310805 / 0103666596", email: "ahouremaurice73@gmail.com" },
  { localite: "Non spécifiée", nom: "CISSE", prenoms: "Mamadou", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707896070", email: "cismamadou32@gmail.com" },
  { localite: "Non spécifiée", nom: "DANHO", prenoms: "Dominique Auguste", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0749505093", email: "danhoauguste@gmail.com" },
  { localite: "Non spécifiée", nom: "DOSSO", prenoms: "Sogbo", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0709665648", email: "papadosso78@gmail.com" },
  { localite: "Non spécifiée", nom: "HOUIN", prenoms: "Mlin Paul Marc", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0708027959 / 0501186203", email: "houinpaul@gmail.com" },
  { localite: "Non spécifiée", nom: "KONÉ", prenoms: "Seydou", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0748124800", email: "koneseydou4812@gmail.com" },
  { localite: "Non spécifiée", nom: "KOUADIO", prenoms: "Brou", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707004039", email: "kouadio.bpaul@yahoo.fr" },
  { localite: "Non spécifiée", nom: "NGUESSAN", prenoms: "Kouakou Robert", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0757592694", email: "kouakourobertnguessan2@gmail.com" },
  { localite: "Non spécifiée", nom: "SILUE", prenoms: "Gnenegnieri", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0709235882", email: "gnenegnierisilue@gmail.com" },
  { localite: "ADIAKÉ", nom: "KOUASSI ÉPOUSE GBEI", prenoms: "Djandouet Anahoua Laure", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0707160433", email: "marielauregbei@gmail.com" },
  { localite: "AGOU", nom: "N'ZI", prenoms: "Koffi Augustin", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707142266 / 0101500768", email: "knzi1401@gmail.com" },
  { localite: "ANYAMA", nom: "KONÉ", prenoms: "Kolo Ozanga Serge", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0748051347", email: "katerinekone75@gmail.com" },
  { localite: "ARRAH", nom: "KOFFI", prenoms: "Amenan Chantal", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0707079502", email: "femmedegloire111@gmail.com" },
  { localite: "ATTÉCOUBÉ", nom: "ADJÉI", prenoms: "Kouamé Emmanuel", fonction: "Directeur(trice) des services administratifs", genre: "Masculin", contacts: "0707512548", email: "adjeimanu@yahoo.fr" },
  { localite: "BASSAWA", nom: "BOTTY", prenoms: "Bi Youzan Faustin", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0506554345 / 0757858450", email: "bottybi323@gmail.com" },
  { localite: "BINGERVILLE", nom: "YEO ÉPOUSE N’DRI", prenoms: "Nalégué Béatrice", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0707765241", email: "ybnalegue@yahoo.fr" },
  { localite: "BODOKRO", nom: "AGNISSAN", prenoms: "Séka Jean Marc", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0748611873 / 0101440181", email: "agnissansekajean@gmail.com" },
  { localite: "BONIÉRÉDOUGOU", nom: "YAO", prenoms: "Yao Eric", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707759384", email: "yao.seminaire@gmail.com" },
  { localite: "BONON", nom: "MEA", prenoms: "Née Koko Pélagie Kanga", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0707756862", email: "meapelagie40@gmail.com" },
  { localite: "BOOKO", nom: "GNAMIEN", prenoms: "Joseph", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0709115750", email: "gnamienj04@gmail.com" },
  { localite: "BOUNDIALI", nom: "NOUHAN", prenoms: "Kasson Jean-Louis", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0708438249 / 0505196530", email: "jlnouhan@gmail.com" },
  { localite: "BUYO", nom: "BAKAYOKO", prenoms: "Moussa", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0505752104 / 0707036533", email: "bakmouss19@gmail.com" },
  { localite: "COCODY", nom: "GNAKO", prenoms: "Dine Elodie Pascale", fonction: "Directeur(trice) des services administratifs", genre: "Féminin", contacts: "0757866395", email: "dinelodie09@gmail.com" },
  { localite: "DABAKALA", nom: "N'DRI", prenoms: "Kouakou Innocent", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707395290 / 0575931876", email: "innocentkouakoundri@gmail.com" },
  { localite: "DABOU", nom: "ÉPSE YAO", prenoms: "Kokora Aya Nina", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0777306320", email: "dameyaokokora@gmail.com" },
  { localite: "DIANRA COMMUNE", nom: "DANHO", prenoms: "Ewrard Roland", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707428089 / 0505054641", email: "danewro75@gmail.com" },
  { localite: "DIVO", nom: "ZAHOUROU", prenoms: "Gnassou", fonction: "Directeur(trice) des services administratifs", genre: "Masculin", contacts: "0708347919", email: "gzahourou@gmail.com" },
  { localite: "DUALLA", nom: "DIAN", prenoms: "Kouame Yannick Leveque", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0748560914", email: "diankyannickleveque@gmail.com" },
  { localite: "FERKESSÉDOUGOU", nom: "NIAMKE", prenoms: "Ekpalé Jean Honoré", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707828921", email: "ekpaleniamke03@gmail.com" },
  { localite: "FRESCO", nom: "KAHO", prenoms: "Louis", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0747682880", email: "kaholouis@gmail.com" },
  { localite: "FRONAN", nom: "KOUAKOU", prenoms: "Ouffoué Delphine", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0103362340", email: "sebeto17@gmail.com" },
  { localite: "GBONNÉ", nom: "KOUADIO", prenoms: "N’guessan Jean Louis", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707037692", email: "kouadio997@gmail.com" },
  { localite: "GRABO", nom: "DIARRASSOUBA", prenoms: "Amadou", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0709646435", email: "amadoudiarrassouba97@gmail.com" },
  { localite: "GRAND-ZATTRY", nom: "KOUAME", prenoms: "Wallice Ferreri Tanoh", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707844485", email: "tanohferreri@gmail.com" },
  { localite: "GUIBÉROUA", nom: "AHOUA", prenoms: "Abonga Justin", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0748421946 / 0505272903", email: "abongajustin@gmail.com" },
  { localite: "GUIGLO", nom: "EDI", prenoms: "Assandé Philippe", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0748928248 / 0586092474", email: "ediassande7@gmail.com" },
  { localite: "GUITRY", nom: "GONEDRE BI", prenoms: "Boh", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707627742", email: "gonedreboniface@yahoo.fr" },
  { localite: "HIRÉ", nom: "KOUAKOU", prenoms: "Edoukou Olivier Albert", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707007652", email: "edoukouolivierk@gmail.com" },
  { localite: "KANI", nom: "KONE", prenoms: "Kolotioloman", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707393845", email: "kolotioloman2005@gmail.com" },
  { localite: "KARAKORO", nom: "FRI", prenoms: "Kouassi Landry", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0709049723", email: "yyechouroun@yahoo.fr" },
  { localite: "KASSÉRÉ", nom: "KOFFI", prenoms: "Yoman Cyprien", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707168597", email: "cyprienkoffi03@gmail.com" },
  { localite: "KOKUMBO", nom: "KOUASSI EPSE ALALI", prenoms: "Ahou Antoinette", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0708342804", email: "mohou2f@gmail.com" },
  { localite: "KONGASSO", nom: "MIHIMIHOUN", prenoms: "N'diamoi Israël", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707268296", email: "yvann182@gmail.com" },
  { localite: "KOONAN", nom: "BRAWA", prenoms: "Yves Hermann Kouadja", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0759952031", email: "brawakouadja@gmail.com" },
  { localite: "KOUMBALA", nom: "KOUASSI", prenoms: "Adje N'doua Koua Bernadin", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0757645680", email: "ndouakouab@gmail.com" },
  { localite: "KOUNAHIRI", nom: "KOULIBALY", prenoms: "Brahima", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0758582909", email: "bk20121970@gmail.com" },
  { localite: "KOUN-FAO", nom: "KOMAN", prenoms: "Yves Abecan", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0708340863", email: "yvesabecan@gmail.com" },
  { localite: "LAKOTA", nom: "VEH", prenoms: "André", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0759917767", email: "vehandre1@gmail.com" },
  { localite: "MAFERE", nom: "HABA", prenoms: "Nestor", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0708413400", email: "hkolmess@gmail.com" },
  { localite: "MAN", nom: "GODI", prenoms: "Hugues", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0708741329", email: "huguesgodi@yahoo.fr" },
  { localite: "MASSALA", nom: "DIOMANDE", prenoms: "Messouho", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0708399351", email: "messouho1.diomande@gmail.com" },
  { localite: "MAYO", nom: "ATTUOMAN", prenoms: "Simon Carmel", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707112369", email: "asimoncarmel@gmail.com" },
  { localite: "M'BAHIAKRO", nom: "YAO", prenoms: "Amoin Lucie", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0747129174", email: "amoinluciekoumoinya4@gmail.com" },
  { localite: "M'BENGUÉ", nom: "SEA", prenoms: "Semao Ambroise", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0708201343", email: "ambroisesea@gmail.com" },
  { localite: "MÉAGUI", nom: "EHOUAN", prenoms: "Niamké Daniel", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0747307300", email: "ehnida1312@gmail.com" },
  { localite: "MINIGNAN", nom: "KONÉ", prenoms: "Katinamplé Honoré", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0748706701", email: "konehonore25@gmail.com" },
  { localite: "NAPIE", nom: "COULIBALY", prenoms: "Adama", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0505935487", email: "couladam68@gmail.com" },
  { localite: "NASSIAN", nom: "ADJE", prenoms: "Djoro Jonas", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0749997033", email: "adjeguten@gmail.com" },
  { localite: "NIELLÉ", nom: "AKA", prenoms: "Allou", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0709540173", email: "akaalloujoblor@gmail.com" },
  { localite: "NIOFOIN", nom: "KOUAKOU", prenoms: "Kouakou Léonard", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0757735506", email: "yoann0803@gmail.com" },
  { localite: "OUANGOLODOUGOU", nom: "DJIÉ", prenoms: "Hermann Brice Tizie", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0747308249", email: "tiziebricemano@gmail.com" },
  { localite: "OUANINOU", nom: "KOUADIO", prenoms: "Konan Nelson", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0102598161", email: "nelsonabo22@gmail.com" },
  { localite: "OUELLÉ", nom: "DAVID", prenoms: "Begui", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0748809299", email: "beguid75@gmail.com" },
  { localite: "OUMÉ", nom: "AKA", prenoms: "Angbonon Simon Pierre", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0709010077", email: "akasimonpierre@gmail.com" },
  { localite: "PRIKRO", nom: "KOMAN", prenoms: "Amon Jean-Baptiste", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707743077", email: "jbkoman38@gmail.com" },
  { localite: "RUBINO", nom: "BONY", prenoms: "Aka Cylvain", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707507872", email: "cylvainbony@gmail.com" },
  { localite: "SAÏOUA", nom: "FOFANA", prenoms: "Aminata", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0708282839", email: "fofsp2014@gmail.com" },
  { localite: "SAMATIGUILA", nom: "BOTTY", prenoms: "Charles Paul", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0749046689", email: "charlespaulbotty@gmail.com" },
  { localite: "SARHALA", nom: "KACOU", prenoms: "Assemien Moïse", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0545146464", email: "moisekacouas@gmail.com" },
  { localite: "SATAMA-SOKORO", nom: "KONÉ", prenoms: "Karim", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0506158787", email: "kkleche74@gmail.com" },
  { localite: "SÉGUÉLON", nom: "N'GUESSAN", prenoms: "Kouassi Arsène Louis", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0757788995", email: "kwassi45@gmail.com" },
  { localite: "SEYDOUGOU", nom: "COULIBALY", prenoms: "Wakpélé", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707747756", email: "wakpelec@gmail.com" },
  { localite: "SIFIÉ", nom: "YAO EPSE LALEKOU", prenoms: "Loukou Alphonsine", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0748331628", email: "alphonsineyaoloukou@gmail.com" },
  { localite: "SIKENSI", nom: "ATTE", prenoms: "Kouamelan Olga Edith Rosine", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0787781949", email: "olroseatte@gmail.com" },
  { localite: "SINFRA", nom: "ANONGBA", prenoms: "AMANE Ignace", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0757444055", email: "anongbabarth@gmail.com" },
  { localite: "SIPILOU", nom: "AKA", prenoms: "N'zi Désiré", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707654387", email: "nzidesireaka74@gmail.com" },
  { localite: "TAABO", nom: "KOHOU BI", prenoms: "Ba Désiré", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0747002140", email: "kohoufils86@gmail.com" },
  { localite: "TABOU", nom: "GNEPA", prenoms: "Maguy Angèle Tamou Épouse Yavo", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0707491048", email: "anoumaguy847@gmail.com" },
  { localite: "TAFIRE", nom: "KOUASSI", prenoms: "Kangah Benoît", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0757240284", email: "kouassikangahb1@gmail.com" },
  { localite: "TAÏ", nom: "DIARRASSOUBA EPSE BAKAYOKO", prenoms: "Mariam", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "07 48 32 02 54 /0102929944", email: "mamback60@gmail.com" },
  { localite: "TANDA", nom: "KONAN", prenoms: "N'guessan Sébastien Olivier", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707264158 / 0101630767", email: "sebastienkonan73@gmail.com" },
  { localite: "TIAPOUM", nom: "KOUADIO", prenoms: "Yao Simon", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707328956", email: "simonkouadio@gmail.com" },
  { localite: "TIASSALÉ", nom: "N'ZI", prenoms: "Kouakou Étienne", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0545474545", email: "kouakouetiennen@gmail.com" },
  { localite: "TIÉMÉ", nom: "CISSÉ", prenoms: "Lassina", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0709261677", email: "cisselassina77@gmail.com" },
  { localite: "TIÉMÉLÉKRO", nom: "ABA", prenoms: "Achi Gérard", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0747230343", email: "aachigerus@yahoo.fr" },
  { localite: "TIÉNINGBOUÉ", nom: "AMANI", prenoms: "Kouadio Adege", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0758207262", email: "amanikouadioadege@gmail.com" },
  { localite: "TIORONIARADOUGOU", nom: "FANNY", prenoms: "Brahima", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0709122891", email: "cfannyibra.fb@gmail.com" },
  { localite: "TORTIYA", nom: "MELA", prenoms: "Seba Diomandé", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0556543494", email: "diomandeseba804@gmail.com" },
  { localite: "TOUBA", nom: "DIOMANDE", prenoms: "Vamara", fonction: "Directeur(trice) des services administratifs", genre: "Masculin", contacts: "0708451278", email: "diomandev@yahoo.fr" },
  { localite: "TRANSUA", nom: "YEBOUA", prenoms: "Kouamé Faustin", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0748123654", email: "yebouafaustin@gmail.com" },
  { localite: "VAVOUA", nom: "TRAORE", prenoms: "Issouf", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0707412589", email: "issouftraorevav@gmail.com" },
  { localite: "YAKASSÉ ATTOBROU", nom: "BOGA", prenoms: "Dapéa Franceline Gigina", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0709754763", email: "bogagina09@gmail.com" },
  { localite: "YAKASSÉ-FEYASSÉ", nom: "KOUAME", prenoms: "Adjoua Pauline", fonction: "Chef(fe) des services administratifs", genre: "Féminin", contacts: "0707894561", email: "kouameadjoua@gmail.com" },
  { localite: "YAMOUSSOUKRO", nom: "KOFFI", prenoms: "Kouamé Jean-Paul", fonction: "Directeur(trice) des services administratifs", genre: "Masculin", contacts: "0707123456", email: "jpkoffiyakro@gmail.com" },
  { localite: "YOPOUGON", nom: "COULIBALY", prenoms: "Bengaly", fonction: "Directeur(trice) des services administratifs", genre: "Masculin", contacts: "0707551597", email: "bengalycoulibaly@gmail.com" },
  { localite: "ZOUAN-HOUNIEN", nom: "TIA", prenoms: "Goueu Robert", fonction: "Chef(fe) des services administratifs", genre: "Masculin", contacts: "0748123698", email: "tiarobert@gmail.com" }
];

// --- UTILITAIRES ---
const formatFonction = (fonction, genre) => {
  let result = fonction;
  if (genre === "Féminin") {
    result = result.replace("Chef(fe)", "Cheffe").replace("Directeur(trice)", "Directrice");
  } else {
    result = result.replace("Chef(fe)", "Chef").replace("Directeur(trice)", "Directeur");
  }
  return result;
};

// --- LOGIQUE API GEMINI ---
const callGemini = async (prompt, systemPrompt = "") => {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${apiKey}`;
  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    systemInstruction: systemPrompt ? { parts: [{ text: systemPrompt }] } : undefined
  };
  const execute = async (attempt = 0) => {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || "Erreur API");
      return data.candidates?.[0]?.content?.parts?.[0]?.text;
    } catch (error) {
      if (attempt < 5) {
        await new Promise(r => setTimeout(r, Math.pow(2, attempt) * 1000));
        return execute(attempt + 1);
      }
      throw error;
    }
  };
  return execute();
};

const callGeminiTTS = async (text) => {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${ttsModelId}:generateContent?key=${apiKey}`;
  const payload = {
    contents: [{ parts: [{ text: `Dis de manière professionnelle : ${text}` }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
    }
  };
  const execute = async (attempt = 0) => {
    try {
      const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await response.json();
      return data.candidates[0].content.parts[0].inlineData.data;
    } catch (error) {
      if (attempt < 5) {
        await new Promise(r => setTimeout(r, Math.pow(2, attempt) * 1000));
        return execute(attempt + 1);
      }
      throw error;
    }
  };
  return execute();
};

const playWAV = (base64Data) => {
  const binaryString = window.atob(base64Data);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
  const sampleRate = 24000;
  const wavHeader = new ArrayBuffer(44);
  const view = new DataView(wavHeader);
  view.setUint32(0, 0x52494646, false);
  view.setUint32(4, 36 + len, true); 
  view.setUint32(8, 0x57415645, false);
  view.setUint32(12, 0x666d7420, false);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  view.setUint32(36, 0x64617461, false);
  view.setUint32(40, len, true);
  const audio = new Audio(URL.createObjectURL(new Blob([wavHeader, bytes], { type: 'audio/wav' })));
  audio.play();
};

// --- COMPOSANTS UI ---
const StatCard = ({ icon, label, value, color }) => (
  <div className={`p-4 rounded-2xl flex items-center gap-4 shadow-sm border border-transparent hover:border-slate-200 transition-all ${color}`}>
    <div className="p-2 bg-white/50 rounded-lg">{icon}</div>
    <div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-[10px] uppercase tracking-wider font-semibold opacity-70">{label}</div>
    </div>
  </div>
);

const MemberCard = ({ member, onAiMessage }) => {
  const [ttsLoading, setTtsLoading] = useState(false);
  const isDirecteur = member.fonction.toLowerCase().includes("directeur");
  const fonctionAccordee = formatFonction(member.fonction, member.genre);
  
  const handleTTS = async () => {
    if (ttsLoading) return;
    setTtsLoading(true);
    try {
      const text = `${member.prenoms} ${member.nom}, ${fonctionAccordee} à ${member.localite === "Non spécifiée" ? "la mairie" : member.localite}.`;
      const audioData = await callGeminiTTS(text);
      playWAV(audioData);
    } catch (err) { console.error(err); }
    finally { setTtsLoading(false); }
  };

  const badgeGenre = member.genre === 'Féminin' ? 'bg-pink-100 text-pink-700' : 'bg-blue-100 text-blue-700';
  const roleLabel = isDirecteur 
    ? (member.genre === "Féminin" ? "Directrice" : "Directeur")
    : (member.genre === "Féminin" ? "Cheffe" : "Chef");

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
      <div className={`h-1.5 ${isDirecteur ? 'bg-yellow-400' : 'bg-blue-500'}`} />
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest ${badgeGenre}`}>{member.genre}</span>
            <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-slate-100 text-slate-600">{roleLabel}</span>
          </div>
          <button onClick={handleTTS} disabled={ttsLoading} className={`p-2 rounded-lg transition-colors ${ttsLoading ? 'bg-indigo-100 text-indigo-400' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white'}`}>
            {ttsLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
        <h3 className="text-base font-bold text-slate-800 leading-tight">{member.nom} <span className="font-medium text-slate-600">{member.prenoms}</span></h3>
        <p className="text-[11px] text-blue-600 font-bold mb-5 flex items-center gap-1 mt-1"><Briefcase className="w-3 h-3" />{fonctionAccordee}</p>
        <div className="space-y-2.5 mb-6 text-slate-600">
          <div className="flex items-center gap-3 text-[13px]"><MapPin className="w-3.5 h-3.5 text-slate-400" /><span className="font-medium truncate">{member.localite}</span></div>
          <div className="flex items-center gap-3 text-[13px]"><Mail className="w-3.5 h-3.5 text-slate-400" /><span className="truncate text-xs">{member.email}</span></div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <a href={`tel:${member.contacts.split('/')[0].trim()}`} className="flex items-center justify-center gap-2 bg-slate-100 text-slate-700 py-2 rounded-xl text-[11px] font-bold hover:bg-slate-200">Appeler</a>
          <button onClick={onAiMessage} className="flex items-center justify-center gap-2 bg-indigo-50 text-indigo-700 py-2 rounded-xl text-[11px] font-bold hover:bg-indigo-600 hover:text-white transition-all group/btn"><Sparkles className="w-3.5 h-3.5 group-hover/btn:animate-pulse" /> IA ✨</button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [genreFilter, setGenreFilter] = useState("Tous");
  const [roleFilter, setRoleFilter] = useState("Tous");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [aiModal, setAiModal] = useState({ open: false, type: '', data: null });
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const stats = useMemo(() => ({
    total: rawData.length,
    hommes: rawData.filter(m => m.genre === "Masculin").length,
    femmes: rawData.filter(m => m.genre === "Féminin").length,
    directeurs: rawData.filter(m => m.fonction.toLowerCase().includes("directeur")).length,
  }), []);

  const filteredData = useMemo(() => rawData.filter(m => {
    const search = searchTerm.toLowerCase();
    const matchesSearch = m.nom.toLowerCase().includes(search) || m.prenoms.toLowerCase().includes(search) || m.localite.toLowerCase().includes(search);
    const matchesGenre = genreFilter === "Tous" || m.genre === genreFilter;
    const matchesRole = roleFilter === "Tous" || (roleFilter === "Directeur" ? m.fonction.toLowerCase().includes("directeur") : !m.fonction.toLowerCase().includes("directeur"));
    return matchesSearch && matchesGenre && matchesRole;
  }), [searchTerm, genreFilter, roleFilter]);

  const handleAiAction = async (type, member = null) => {
    setAiLoading(true); setAiResult(""); setErrorMsg(""); setAiModal({ open: true, type, data: member });
    try {
      if (type === 'message') {
        const title = formatFonction(member.fonction, member.genre);
        const prompt = `Rédige un message court et professionnel pour contacter ${member.prenoms} ${member.nom}, ${title} à ${member.localite}.`;
        const res = await callGemini(prompt, "Assistant administratif REDCSAMCI.");
        setAiResult(res);
      } else if (type === 'analyze') {
        const res = await callGemini(`Analyse ce réseau de mairies ivoiriennes composé de ${stats.total} membres.`, "Expert management public.");
        setAiResult(res);
      }
    } catch (err) { setErrorMsg("Erreur de connexion Gemini."); }
    finally { setAiLoading(false); }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100">
      <header className="bg-blue-700 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 p-2 rounded-lg text-blue-900"><Users className="w-6 h-6" /></div>
            <div><h1 className="text-xl font-bold leading-none tracking-tight">REDCSAMCI</h1><p className="text-blue-100 text-[10px] uppercase tracking-widest mt-1 font-semibold">Répertoire Intelligent ✨</p></div>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <button onClick={() => setIsFormOpen(true)} className="flex items-center gap-2 bg-yellow-400 text-blue-900 px-5 py-2 rounded-full font-bold text-sm shadow-md hover:bg-yellow-300 transition-all active:scale-95"><ClipboardCheck className="w-4 h-4" /> Rejoindre ✨</button>
            <button onClick={() => handleAiAction('analyze')} className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-full font-bold text-sm shadow-md hover:bg-indigo-500 transition-all active:scale-95"><Sparkles className="w-4 h-4" /> Analyser ✨</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard icon={<Users className="w-5 h-5" />} label="Total" value={stats.total} color="bg-blue-100 text-blue-700" />
          <StatCard icon={<User className="w-5 h-5" />} label="Hommes" value={stats.hommes} color="bg-indigo-100 text-indigo-700" />
          <StatCard icon={<User className="w-5 h-5" />} label="Femmes" value={stats.femmes} color="bg-pink-100 text-pink-700" />
          <StatCard icon={<Briefcase className="w-5 h-5" />} label="Direction" value={stats.directeurs} color="bg-yellow-100 text-yellow-700" />
        </div>

        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input type="text" placeholder="Rechercher..." className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <select className="flex-1 px-4 py-3 bg-slate-50 border rounded-2xl text-sm" value={genreFilter} onChange={(e) => setGenreFilter(e.target.value)}><option value="Tous">Genres</option><option value="Masculin">Hommes</option><option value="Féminin">Femmes</option></select>
            <select className="flex-1 px-4 py-3 bg-slate-50 border rounded-2xl text-sm" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}><option value="Tous">Fonctions</option><option value="Directeur">Direction</option><option value="Chef">Services</option></select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((member, idx) => <MemberCard key={idx} member={member} onAiMessage={() => handleAiAction('message', member)} />)}
        </div>
      </main>

      {isFormOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="bg-blue-700 p-5 flex justify-between items-center text-white">
              <div className="flex items-center gap-3"><ClipboardCheck className="w-6 h-6 text-yellow-300" /><h3 className="text-xl font-bold">Adhésion REDCSAMCI ✨</h3></div>
              <button onClick={() => setIsFormOpen(false)} className="p-2 rounded-full hover:bg-white/20 transition-colors"><X className="w-6 h-6" /></button>
            </div>
            <iframe src="[https://docs.google.com/forms/d/e/1FAIpQLSdCIrGm0IQQM6mN9XKvcj_DBmi5sfe-GNEXZVEDZSuqfJDNMg/viewform?embedded=true](https://docs.google.com/forms/d/e/1FAIpQLSdCIrGm0IQQM6mN9XKvcj_DBmi5sfe-GNEXZVEDZSuqfJDNMg/viewform?embedded=true)" className="flex-1 w-full border-0">Chargement…</iframe>
          </div>
        </div>
      )}

      {aiModal.open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="bg-indigo-600 p-6 flex justify-between items-center text-white">
              <div className="flex items-center gap-3"><Sparkles className="w-6 h-6 text-yellow-300" /><h3 className="text-xl font-bold">{aiModal.type === 'message' ? 'Assistant IA ✨' : 'Analyse IA ✨'}</h3></div>
              <button onClick={() => setAiModal({ ...aiModal, open: false })} className="p-2 rounded-full hover:bg-white/20 transition-colors"><X className="w-6 h-6" /></button>
            </div>
            <div className="p-8">
              {aiLoading ? <div className="text-center py-12"><Loader2 className="w-12 h-12 text-indigo-600 animate-spin mx-auto mb-6" /><p className="text-slate-500 font-semibold animate-pulse">Traitement Gemini...</p></div> : 
              <div className="space-y-5">
                <div className="bg-slate-50 p-6 rounded-2xl border text-slate-700 whitespace-pre-wrap max-h-[45vh] overflow-y-auto font-medium">{aiResult || errorMsg}</div>
                <div className="flex justify-end gap-3 pt-2"><button onClick={() => navigator.clipboard.writeText(aiResult)} className="px-6 py-3 bg-slate-100 rounded-xl font-bold text-sm">Copier</button></div>
              </div>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}