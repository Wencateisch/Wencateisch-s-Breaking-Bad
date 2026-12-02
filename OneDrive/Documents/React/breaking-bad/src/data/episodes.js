// Breaking Bad episode guide.
//
// Episode titles, air dates, runtimes, summaries and stills come from TVMaze
// and are bundled locally under `public/images/episodes` so the guide works
// offline. Trailers are official uploads from the "Breaking Bad & Beyond"
// YouTube channel; each ID was checked through YouTube's oEmbed endpoint.
// Episodes without an official teaser fall back to an official scene from the
// same episode and are labelled as such.

const img = (path) => `${process.env.PUBLIC_URL}/${path}`;

const raw = [
  {
    "id": "s01e01",
    "code": "S01E01",
    "season": 1,
    "number": 1,
    "name": "Pilot",
    "airdate": "2008-01-20",
    "runtime": 60,
    "summary": "A high-school chemistry teacher (Bryan Cranston) is diagnosed with a deadly cancer, so he puts his expertise to use and teams with an ex-student (Aaron Paul) to manufacture top-grade crystal meth in hopes of providing for his family after he's gone.",
    "image": "images/episodes/s01e01.jpg",
    "video": {
      "id": "yAAphfWE3Vs",
      "kind": "Teaser"
    }
  },
  {
    "id": "s01e02",
    "code": "S01E02",
    "season": 1,
    "number": 2,
    "name": "Cat's in the Bag...",
    "airdate": "2008-01-27",
    "runtime": 60,
    "summary": "After the accident in the desert, Walter and Jesse need to dispose of the unfortunate mess in their rolling lab of an RV, and Skyler begins to suspect that Walter and Jesse are involved in some mysterious goings-on.",
    "image": "images/episodes/s01e02.jpg",
    "video": {
      "id": "E5UMjqSBGJQ",
      "kind": "Teaser"
    }
  },
  {
    "id": "s01e03",
    "code": "S01E03",
    "season": 1,
    "number": 3,
    "name": "...and the Bag's in the River",
    "airdate": "2008-02-10",
    "runtime": 60,
    "summary": "Walter and Jesse fight about the latter's drug use, so he leaves, forcing Walter to deal with their captive, Krazy-8 (Max Arciniega); Hank uses scared-straight tactics with Walter Jr. when his aunt suspects he's smoking pot; Skyler is furious when Walter stays away from home.",
    "image": "images/episodes/s01e03.jpg",
    "video": {
      "id": "EBvuGkqX894",
      "kind": "Teaser"
    }
  },
  {
    "id": "s01e04",
    "code": "S01E04",
    "season": 1,
    "number": 4,
    "name": "Cancer Man",
    "airdate": "2008-02-17",
    "runtime": 60,
    "summary": "Walter announces to the family that he has cancer; the DEA believes there is a new big-time player in the Albuquerque drug business; a depressed Walter takes his anger out on a worthy recipient; Jesse pays a surprise visit to his parents' house.",
    "image": "images/episodes/s01e04.jpg",
    "video": {
      "id": "ddDIiNKGaXA",
      "kind": "Teaser"
    }
  },
  {
    "id": "s01e05",
    "code": "S01E05",
    "season": 1,
    "number": 5,
    "name": "Gray Matter",
    "airdate": "2008-02-24",
    "runtime": 60,
    "summary": "At a birthday party for a successful former science colleague, Walter is offered a job; Jesse tries gaining legitimate employment but winds up back cooking meth, and an inferior kind at that; Skyler assembles the family for an intervention to get Walter to agree to chemotherapy, but he's concerned about quality-of-life issues and their financial difficulties.",
    "image": "images/episodes/s01e05.jpg",
    "video": {
      "id": "Nv6ofp2bBuY",
      "kind": "Teaser"
    }
  },
  {
    "id": "s01e06",
    "code": "S01E06",
    "season": 1,
    "number": 6,
    "name": "Crazy Handful of Nothin'",
    "airdate": "2008-03-02",
    "runtime": 60,
    "summary": "Walter, in the throes of his chemotherapy treatment and needing money more than ever, agrees to cook more crystal meth with Jesse; Skinny Pete hooks Jesse up with an important new contact, while the DEA intensifies its investigation of Albuquerque's new drug kingpin.",
    "image": "images/episodes/s01e06.jpg",
    "video": {
      "id": "pXYCgw-idGY",
      "kind": "Teaser"
    }
  },
  {
    "id": "s01e07",
    "code": "S01E07",
    "season": 1,
    "number": 7,
    "name": "A No-Rough-Stuff-Type Deal",
    "airdate": "2008-03-09",
    "runtime": 60,
    "summary": "Walter and Jesse do business with a new partner-in-crime, but immediately run into \"production problems,\" which necessitates a nearly impossible mission to knock off a chemical-supply house. Meanwhile, Marie throws a baby shower for Skyler and presents her with an unusual gift that shows a different side of the aunt-to-be.",
    "image": "images/episodes/s01e07.jpg",
    "video": {
      "id": "a5JYlSoMWvI",
      "kind": "Teaser"
    }
  },
  {
    "id": "s02e01",
    "code": "S02E01",
    "season": 2,
    "number": 1,
    "name": "Seven Thirty-Seven",
    "airdate": "2009-03-08",
    "runtime": 60,
    "summary": "Season 2 kicks off with Walt and Jesse once again bearing witness to Tuco's incendiary disposition, which leads them to the conclusion that it's time to put an end to their business dealings with him. But the question is how. Meanwhile, Hank serves as a go-between for estranged sisters Skyler and Marie.",
    "image": "images/episodes/s02e01.jpg",
    "video": {
      "id": "qlE5cNgmsh8",
      "kind": "Teaser"
    }
  },
  {
    "id": "s02e02",
    "code": "S02E02",
    "season": 2,
    "number": 2,
    "name": "Grilled",
    "airdate": "2009-03-15",
    "runtime": 60,
    "summary": "Trying to dissociate themselves from the volatile Tuco takes a bad turn when Walt and Jesse get trapped with the dealer, and Skyler, worried about her missing husband, receives comfort from her sister and brother-in-law. Hank, meanwhile, pays a business call on Jesse's mother.",
    "image": "images/episodes/s02e02.jpg",
    "video": {
      "id": "tYIpx8K0QZI",
      "kind": "Teaser"
    }
  },
  {
    "id": "s02e03",
    "code": "S02E03",
    "season": 2,
    "number": 3,
    "name": "Bit by a Dead Bee",
    "airdate": "2009-03-22",
    "runtime": 60,
    "summary": "Walt and Jesse attempt to cover their tracks and distance themselves from Tuco, but they soon find that business is taking a hit along with their financial situation. Meanwhile, Hank and his DEA investigation into the meth ring get a major break that just might put Walt and Jesse in their crosshairs.",
    "image": "images/episodes/s02e03.jpg",
    "video": {
      "id": "yj_Y0QbmcWg",
      "kind": "Teaser"
    }
  },
  {
    "id": "s02e04",
    "code": "S02E04",
    "season": 2,
    "number": 4,
    "name": "Down",
    "airdate": "2009-03-29",
    "runtime": 60,
    "summary": "Despite Walt's attempt to reconnect with the family, a suspicious Skyler keeps him at arm's length and worries about what he's been up to while he's been away from the house; Jesse finds himself on the streets once again and struggles to improve his lot in life.",
    "image": "images/episodes/s02e04.jpg",
    "video": {
      "id": "MQane-CtnHk",
      "kind": "Teaser"
    }
  },
  {
    "id": "s02e05",
    "code": "S02E05",
    "season": 2,
    "number": 5,
    "name": "Breakage",
    "airdate": "2009-04-05",
    "runtime": 60,
    "summary": "Hank deals with some lingering aftereffects from his confrontation with Tuco; bills are piling up at the White house and tensions are beginning to run high; Jesse organizes a crew of dealers to take their product to the streets.",
    "image": "images/episodes/s02e05.jpg",
    "video": {
      "id": "euSgPZZ15OM",
      "kind": "Teaser"
    }
  },
  {
    "id": "s02e06",
    "code": "S02E06",
    "season": 2,
    "number": 6,
    "name": "Peekaboo",
    "airdate": "2009-04-12",
    "runtime": 60,
    "summary": "Walt returns to teaching at the high school; when Skinny Pete gets taken advantage of and ripped off, Jesse steps in, but bites off more than he can chew; Skyler takes the opportunity to show her appreciation for Gretchen's kindness in picking up the tab for Walt's treatments.",
    "image": "images/episodes/s02e06.jpg",
    "video": {
      "id": "8hgDf43Y-sw",
      "kind": "Teaser"
    }
  },
  {
    "id": "s02e07",
    "code": "S02E07",
    "season": 2,
    "number": 7,
    "name": "Negro Y Azul",
    "airdate": "2009-04-19",
    "runtime": 60,
    "summary": "Walt and Jesse contemplate an expansion of their business; Hank experiences a hassle in El Paso as he tries to adapt to his new coworkers; Skyler's new job opportunity leads to her reconnecting with an ex-colleague; and Jesse interacts with his new landlady.",
    "image": "images/episodes/s02e07.jpg",
    "video": {
      "id": "XUZssoKS2Us",
      "kind": "Teaser"
    }
  },
  {
    "id": "s02e08",
    "code": "S02E08",
    "season": 2,
    "number": 8,
    "name": "Better Call Saul",
    "airdate": "2009-04-26",
    "runtime": 60,
    "summary": "Badger's brush with the law leads Walt and Jesse to call in a shady lawyer; the DEA believes it has a line on the mysterious and elusive \"Heisenberg\"; Hank's stint in El Paso is up and he returns to Albuquerque, but his mental makeup causes concern for Marie.",
    "image": "images/episodes/s02e08.jpg",
    "video": {
      "id": "cz2pF9qW8fw",
      "kind": "Teaser"
    }
  },
  {
    "id": "s02e09",
    "code": "S02E09",
    "season": 2,
    "number": 9,
    "name": "4 Days Out",
    "airdate": "2009-05-03",
    "runtime": 60,
    "summary": "After undergoing a PET-CAT scan and fearing the worst, Walt takes lawyer Saul's advice and hunkers down for a marathon session of cooking product; Jesse's romance with his landlady is heating up, but must cool off quickly when he and Walt head for the desert to take care of business.",
    "image": "images/episodes/s02e09.jpg",
    "video": {
      "id": "1sr3dBh1Eto",
      "kind": "Teaser"
    }
  },
  {
    "id": "s02e10",
    "code": "S02E10",
    "season": 2,
    "number": 10,
    "name": "Over",
    "airdate": "2009-05-10",
    "runtime": 60,
    "summary": "The Whites throw a party to thank family and friends for their support through Walt's trying time, but it turns ugly when he and Hank get into a bitter argument; later, a pent-up and fed-up Walt tries to occupy his time with home-improvement projects. Worried about Walt's physical and emotional states, Skyler confides in her boss; Jane keeps her relationship with Jesse a secret from her father.",
    "image": "images/episodes/s02e10.jpg",
    "video": {
      "id": "_SY2dGY0hf4",
      "kind": "Teaser"
    }
  },
  {
    "id": "s02e11",
    "code": "S02E11",
    "season": 2,
    "number": 11,
    "name": "Mandala",
    "airdate": "2009-05-17",
    "runtime": 60,
    "summary": "Saul suggests a new business partner for Walt and Jesse after they begin to lose their dealers to some unforeseen circumstances. At work, Skyler confronts Ted after she uncovers some unnerving information; and Jesse opens up to Jane about what he does for a living, with disastrous results.",
    "image": "images/episodes/s02e11.jpg",
    "video": {
      "id": "L6G0VxscwqE",
      "kind": "Official scene"
    }
  },
  {
    "id": "s02e12",
    "code": "S02E12",
    "season": 2,
    "number": 12,
    "name": "Phoenix",
    "airdate": "2009-05-24",
    "runtime": 60,
    "summary": "A new addition joins the White family as Walter Jr. attempts to help out his struggling family by launching a new Web site. Elsewhere, Jesse's addiction worsens and his relationship with Jane begins to negatively impact Walt and her father.",
    "image": "images/episodes/s02e12.jpg",
    "video": {
      "id": "RyxFz3GqNqE",
      "kind": "Teaser"
    }
  },
  {
    "id": "s02e13",
    "code": "S02E13",
    "season": 2,
    "number": 13,
    "name": "ABQ",
    "airdate": "2009-05-31",
    "runtime": 60,
    "summary": "In the Season 2 finale, Skyler's frustration with Walt's secrecy boils over; Jesse is dealt a devastating blow that leads him down a path of self-destruction, and only Walt is willing to help him; and a grief-stricken Donald experiences more tragedy.",
    "image": "images/episodes/s02e13.jpg",
    "video": {
      "id": "QLoSMnaufd4",
      "kind": "Teaser"
    }
  },
  {
    "id": "s03e01",
    "code": "S03E01",
    "season": 3,
    "number": 1,
    "name": "No Más",
    "airdate": "2010-03-21",
    "runtime": 60,
    "summary": "In the third-season premiere, Walt faces a new threat on a new front and deals with an increasingly angry Skyler, who must consider what to do next with her life and the kids'. Meanwhile, Jesse comes face-to-face with some startling self-revelations.",
    "image": "images/episodes/s03e01.jpg",
    "video": {
      "id": "mTQlXR4la94",
      "kind": "Teaser"
    }
  },
  {
    "id": "s03e02",
    "code": "S03E02",
    "season": 3,
    "number": 2,
    "name": "Caballo sin Nombre",
    "airdate": "2010-03-28",
    "runtime": 60,
    "summary": "Despite ever-increasing tension between Walt and Skyler, he pulls out all the stops in an effort to reconcile with the family. Elsewhere, Saul is instrumental in getting Jesse involved in a most-unusual investment opportunity.",
    "image": "images/episodes/s03e02.jpg",
    "video": {
      "id": "63vh-UWo0t8",
      "kind": "Teaser"
    }
  },
  {
    "id": "s03e03",
    "code": "S03E03",
    "season": 3,
    "number": 3,
    "name": "I.F.T.",
    "airdate": "2010-04-04",
    "runtime": 60,
    "summary": "Walt disregards Skyler's demands and the rift between them widens dramatically, pushing her to take even more drastic steps. Meanwhile, continuing anxiety and panic attacks plague Hank, which leads to a serious situation at the Drug Enforcement Agency.",
    "image": "images/episodes/s03e03.jpg",
    "video": {
      "id": "MQI-vrkIvo4",
      "kind": "Official scene"
    }
  },
  {
    "id": "s03e04",
    "code": "S03E04",
    "season": 3,
    "number": 4,
    "name": "Green Light",
    "airdate": "2010-04-11",
    "runtime": 60,
    "summary": "Skyler's latest bit of bad news proves to be a blow to Walt, and his loss of control endangers his job and his business relationships with Saul and Jesse. Hank goes full-speed ahead into the agency's investigation of the blue-meth case, while Jesse cooks up a new plan.",
    "image": "images/episodes/s03e04.jpg",
    "video": {
      "id": "5iEJcs6e0ZQ",
      "kind": "Teaser"
    }
  },
  {
    "id": "s03e05",
    "code": "S03E05",
    "season": 3,
    "number": 5,
    "name": "Más",
    "airdate": "2010-04-18",
    "runtime": 60,
    "summary": "When Gus intensifies efforts to persuade Walt to get back in the meth business, Jesse takes exception and a rift appears in his and Walt's personal relationship. Meanwhile, Skyler's new relationship isn't turning out as she'd like; and Marie tells Skyler about her concerns for the increasingly troubled Hank and his well-being.",
    "image": "images/episodes/s03e05.jpg",
    "video": {
      "id": "kAI0Kde68Us",
      "kind": "Official scene"
    }
  },
  {
    "id": "s03e06",
    "code": "S03E06",
    "season": 3,
    "number": 6,
    "name": "Sunset",
    "airdate": "2010-04-25",
    "runtime": 60,
    "summary": "Walt moves into new digs and a distraught Walter Jr. demands to know just where his parents' relationship stands. Meanwhile, Hank's investigation is beginning to hit too close to home for Walt, causing serious concerns for him and Jesse.",
    "image": "images/episodes/s03e06.jpg",
    "video": {
      "id": "GIsMm4sA6eY",
      "kind": "Official scene"
    }
  },
  {
    "id": "s03e07",
    "code": "S03E07",
    "season": 3,
    "number": 7,
    "name": "One Minute",
    "airdate": "2010-05-02",
    "runtime": 60,
    "summary": "Hank's behavior becomes increasingly more unpredictable and volatile, which leads to a confrontation with Jesse and problems at the DEA; Skyler wants Walt to make a deal; and Gus' decisions result in some serious consequences.",
    "image": "images/episodes/s03e07.jpg",
    "video": {
      "id": "dECxmY7YQaY",
      "kind": "Teaser"
    }
  },
  {
    "id": "s03e08",
    "code": "S03E08",
    "season": 3,
    "number": 8,
    "name": "I See You",
    "airdate": "2010-05-09",
    "runtime": 60,
    "summary": "The White and Schrader families anxiously await word on Hank's condition. Meanwhile, Jesse takes care of business at the lab while Walt tries to make peace with Gus, but after witnessing a terrifying flash of anger, Walt starts to fear for his and his family's lives.",
    "image": "images/episodes/s03e08.jpg",
    "video": {
      "id": "9hKjRJd5CxQ",
      "kind": "Teaser"
    }
  },
  {
    "id": "s03e09",
    "code": "S03E09",
    "season": 3,
    "number": 9,
    "name": "Kafkaesque",
    "airdate": "2010-05-16",
    "runtime": 60,
    "summary": "Hank's stay in the hospital is accompanied by some daunting bills, but Skyler thinks she has a way of dealing with them. Meanwhile, some of the problems between Walt and Gus are ameliorated; and Jesse seeks more independence and grabs a profitable opportunity that presents itself.",
    "image": "images/episodes/s03e09.jpg",
    "video": {
      "id": "cSfUOnApY8A",
      "kind": "Teaser"
    }
  },
  {
    "id": "s03e10",
    "code": "S03E10",
    "season": 3,
    "number": 10,
    "name": "Fly",
    "airdate": "2010-05-23",
    "runtime": 60,
    "summary": "When Walt becomes driven to distraction by a contaminant in the lab, he refuses to cook meth until they are able to get rid of it.",
    "image": "images/episodes/s03e10.jpg",
    "video": {
      "id": "Uhjq_kCWb-g",
      "kind": "Teaser"
    }
  },
  {
    "id": "s03e11",
    "code": "S03E11",
    "season": 3,
    "number": 11,
    "name": "Abiquiu",
    "airdate": "2010-05-30",
    "runtime": 60,
    "summary": "Skyler's increased involvement in Walt's business causes him concern; Hank's recovery is plagued by setbacks; and Jesse makes a surprising discovery as he gets more involved in his new enterprise.",
    "image": "images/episodes/s03e11.jpg",
    "video": {
      "id": "MpkPm7r_iCk",
      "kind": "Teaser"
    }
  },
  {
    "id": "s03e12",
    "code": "S03E12",
    "season": 3,
    "number": 12,
    "name": "Half Measures",
    "airdate": "2010-06-06",
    "runtime": 60,
    "summary": "Jesse ignores Walt's advice and finds himself in a dangerous situation. Fearing for Jesse's safety, Walt takes drastic measures to try to put things right. And tragedy strikes following an unexpected confrontation.",
    "image": "images/episodes/s03e12.jpg",
    "video": {
      "id": "yIlHUDB60-g",
      "kind": "Teaser"
    }
  },
  {
    "id": "s03e13",
    "code": "S03E13",
    "season": 3,
    "number": 13,
    "name": "Full Measure",
    "airdate": "2010-06-13",
    "runtime": 60,
    "summary": "Jesse goes on the lam in the third-season finale. But Mike is right on his heels, so Walt works a deal with Gus and comes up with an unsettling plan that might help guarantee both his and Jesse's safety.",
    "image": "images/episodes/s03e13.jpg",
    "video": {
      "id": "KSSNXdNXcnw",
      "kind": "Official scene"
    }
  },
  {
    "id": "s04e01",
    "code": "S04E01",
    "season": 4,
    "number": 1,
    "name": "Box Cutter",
    "airdate": "2011-07-17",
    "runtime": 60,
    "summary": "In the Season 4 opener, Walt and Jesse are confronted by the life-threatening consequences of their actions. Meanwhile, Skyler contends with a puzzling disappearance, and Marie finds it difficult to help a recovering Hank.",
    "image": "images/episodes/s04e01.jpg",
    "video": {
      "id": "fNaOQ5Wn5no",
      "kind": "Teaser"
    }
  },
  {
    "id": "s04e02",
    "code": "S04E02",
    "season": 4,
    "number": 2,
    "name": "Thirty-Eight Snub",
    "airdate": "2011-07-24",
    "runtime": 60,
    "summary": "Walt tries to establish a new alliance as he plots his next move. Meanwhile, Skyler urges Walt to consider a business opportunity that could keep the family safe.",
    "image": "images/episodes/s04e02.jpg",
    "video": {
      "id": "JkPf7MSdm-A",
      "kind": "Teaser"
    }
  },
  {
    "id": "s04e03",
    "code": "S04E03",
    "season": 4,
    "number": 3,
    "name": "Open House",
    "airdate": "2011-07-31",
    "runtime": 60,
    "summary": "Goings-on at Jesse's place start to get out of control; Skyler reluctantly turns to Saul for help; Marie settles back into an old habit; and Hank hears from an old friend who needs assistance.",
    "image": "images/episodes/s04e03.jpg",
    "video": {
      "id": "xIIkVkZilzw",
      "kind": "Teaser"
    }
  },
  {
    "id": "s04e04",
    "code": "S04E04",
    "season": 4,
    "number": 4,
    "name": "Bullet Points",
    "airdate": "2011-08-07",
    "runtime": 60,
    "summary": "The Cartel makes a power move; Skyler and Walt reveal something embarrassing to the family; and Jesse's misdeeds bring some unwanted attention.",
    "image": "images/episodes/s04e04.jpg",
    "video": {
      "id": "MSw_yK9Kzls",
      "kind": "Teaser"
    }
  },
  {
    "id": "s04e05",
    "code": "S04E05",
    "season": 4,
    "number": 5,
    "name": "Shotgun",
    "airdate": "2011-08-14",
    "runtime": 60,
    "summary": "Jesse's disappearance leaves Walt fearing the worst; Skyler has a surprising reunion; and Hank gives Det. Roberts bad news.",
    "image": "images/episodes/s04e05.jpg",
    "video": {
      "id": "Jz50qjfv9fw",
      "kind": "Teaser"
    }
  },
  {
    "id": "s04e06",
    "code": "S04E06",
    "season": 4,
    "number": 6,
    "name": "Cornered",
    "airdate": "2011-08-21",
    "runtime": 60,
    "summary": "A shocking discovery unsettles Skyler; Walter Jr. leans on his father to make a special purchase; Mike gets surprise help from Jesse.",
    "image": "images/episodes/s04e06.jpg",
    "video": {
      "id": "ZJKjryyqsTY",
      "kind": "Teaser"
    }
  },
  {
    "id": "s04e07",
    "code": "S04E07",
    "season": 4,
    "number": 7,
    "name": "Problem Dog",
    "airdate": "2011-08-28",
    "runtime": 60,
    "summary": "A frustrated Walt takes on a risky gamble; Skyler encounters problems with her latest business venture; Hank requires Walter Jr.'s services for an unusual reason.",
    "image": "images/episodes/s04e07.jpg",
    "video": {
      "id": "IZYXHakdN78",
      "kind": "Teaser"
    }
  },
  {
    "id": "s04e08",
    "code": "S04E08",
    "season": 4,
    "number": 8,
    "name": "Hermanos",
    "airdate": "2011-09-04",
    "runtime": 60,
    "summary": "Skyler devises a plan to cure her money woes; Hank recruits Walt to help him work out a theory, while Walt grows impatient with Jesse.",
    "image": "images/episodes/s04e08.jpg",
    "video": {
      "id": "YEjQesM_J8Y",
      "kind": "Teaser"
    }
  },
  {
    "id": "s04e09",
    "code": "S04E09",
    "season": 4,
    "number": 9,
    "name": "Bug",
    "airdate": "2011-09-11",
    "runtime": 60,
    "summary": "Mistakes from Skyler's past prove to be impactful to the present; Gus is spurred to action against rivals; Jesse seeks help from Walt but the results are mixed.",
    "image": "images/episodes/s04e09.jpg",
    "video": {
      "id": "ouczw5lb_2I",
      "kind": "Teaser"
    }
  },
  {
    "id": "s04e10",
    "code": "S04E10",
    "season": 4,
    "number": 10,
    "name": "Salud",
    "airdate": "2011-09-18",
    "runtime": 60,
    "summary": "The family becomes gravely concerned when Walt doesn't show up for his son's 16th birthday celebration. And Jesse's lab skills are tested in Walt's absence.",
    "image": "images/episodes/s04e10.jpg",
    "video": {
      "id": "w8FtmzCFtPE",
      "kind": "Teaser"
    }
  },
  {
    "id": "s04e11",
    "code": "S04E11",
    "season": 4,
    "number": 11,
    "name": "Crawl Space",
    "airdate": "2011-09-25",
    "runtime": 60,
    "summary": "Walt moves to protect his secret and Gus; Skyler is stymied in her attempt to help Ted with his financial problem.",
    "image": "images/episodes/s04e11.jpg",
    "video": {
      "id": "S3NYqFektyY",
      "kind": "Teaser"
    }
  },
  {
    "id": "s04e12",
    "code": "S04E12",
    "season": 4,
    "number": 12,
    "name": "End Times",
    "airdate": "2011-10-02",
    "runtime": 60,
    "summary": "Hank leans on Gomez to explore one final lead, as Walt scrambles to protect his family. Meanwhile, Jesse learns some unsettling news and races to share it with Walt.",
    "image": "images/episodes/s04e12.jpg",
    "video": {
      "id": "faOv8s8bSJA",
      "kind": "Teaser"
    }
  },
  {
    "id": "s04e13",
    "code": "S04E13",
    "season": 4,
    "number": 13,
    "name": "Face Off",
    "airdate": "2011-10-09",
    "runtime": 60,
    "summary": "The fourth season ends with Walt and Jesse squaring off against Gus. Elsewhere, Walt acquires a surprise confederate with help from Saul.",
    "image": "images/episodes/s04e13.jpg",
    "video": {
      "id": "CXIpCgTHriU",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e01",
    "code": "S05E01",
    "season": 5,
    "number": 1,
    "name": "Live Free or Die",
    "airdate": "2012-07-15",
    "runtime": 60,
    "summary": "In the series 5 premiere, Walt deals with the aftermath of the explosion, while Hank wraps up his investigation of Gus and his criminal empire.",
    "image": "images/episodes/s05e01.jpg",
    "video": {
      "id": "iGiwNjVAKZI",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e02",
    "code": "S05E02",
    "season": 5,
    "number": 2,
    "name": "Madrigal",
    "airdate": "2012-07-22",
    "runtime": 60,
    "summary": "Walt and Jesse seek out an unlikely partner for a new business venture. The DEA follows up new leads in its investigation.",
    "image": "images/episodes/s05e02.jpg",
    "video": {
      "id": "4ibKvJ445oM",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e03",
    "code": "S05E03",
    "season": 5,
    "number": 3,
    "name": "Hazard Pay",
    "airdate": "2012-07-29",
    "runtime": 60,
    "summary": "Walt and Jesse put a business plan into action. Walt confesses a secret to Marie.",
    "image": "images/episodes/s05e03.jpg",
    "video": {
      "id": "VXWQDkUJPig",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e04",
    "code": "S05E04",
    "season": 5,
    "number": 4,
    "name": "Fifty-One",
    "airdate": "2012-08-05",
    "runtime": 60,
    "summary": "Walt celebrates another birthday. Skyler considers her options. An associate complicates Walt and Jesse's plan.",
    "image": "images/episodes/s05e04.jpg",
    "video": {
      "id": "bxrEVukmgt0",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e05",
    "code": "S05E05",
    "season": 5,
    "number": 5,
    "name": "Dead Freight",
    "airdate": "2012-08-12",
    "runtime": 60,
    "summary": "Walt's team must get creative to obtain the materials they need to continue their operation.",
    "image": "images/episodes/s05e05.jpg",
    "video": {
      "id": "ZIyN2IZ26R4",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e06",
    "code": "S05E06",
    "season": 5,
    "number": 6,
    "name": "Buyout",
    "airdate": "2012-08-19",
    "runtime": 60,
    "summary": "Walt, Jesse, and Mike struggle over the future of their business, as occupational hazards weigh on Jesse.",
    "image": "images/episodes/s05e06.jpg",
    "video": {
      "id": "XIpCSg7zqTw",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e07",
    "code": "S05E07",
    "season": 5,
    "number": 7,
    "name": "Say My Name",
    "airdate": "2012-08-26",
    "runtime": 60,
    "summary": "Walt takes control of business matters as Mike grapples with the consequences of his actions.",
    "image": "images/episodes/s05e07.jpg",
    "video": {
      "id": "ICU-5QEVfjE",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e08",
    "code": "S05E08",
    "season": 5,
    "number": 8,
    "name": "Gliding Over All",
    "airdate": "2012-09-02",
    "runtime": 60,
    "summary": "Walt ties up loose ends. Seeing the evidence of his success, he makes a startling and dangerous decision.",
    "image": "images/episodes/s05e08.jpg",
    "video": {
      "id": "VhGMFyJsUDg",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e09",
    "code": "S05E09",
    "season": 5,
    "number": 9,
    "name": "Blood Money",
    "airdate": "2013-08-11",
    "runtime": 60,
    "summary": "As Walt and Jesse adjust to life out of the business, Hank grapples with a troubling lead.",
    "image": "images/episodes/s05e09.jpg",
    "video": {
      "id": "-JCO98QUD9s",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e10",
    "code": "S05E10",
    "season": 5,
    "number": 10,
    "name": "Buried",
    "airdate": "2013-08-18",
    "runtime": 60,
    "summary": "While Skyler's past catches up with her, Walt covers his tracks. Jesse continues to struggle with his guilt.",
    "image": "images/episodes/s05e10.jpg",
    "video": {
      "id": "Ce999Mr14uI",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e11",
    "code": "S05E11",
    "season": 5,
    "number": 11,
    "name": "Confessions",
    "airdate": "2013-08-25",
    "runtime": 60,
    "summary": "Jesse decides to make a change, while Walt and Skyler try to deal with an unexpected demand.",
    "image": "images/episodes/s05e11.jpg",
    "video": {
      "id": "j0ryjat3CjI",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e12",
    "code": "S05E12",
    "season": 5,
    "number": 12,
    "name": "Rabid Dog",
    "airdate": "2013-09-01",
    "runtime": 60,
    "summary": "An unusual strategy starts to bear fruit, while plans are set in motion that could change everything.",
    "image": "images/episodes/s05e12.jpg",
    "video": {
      "id": "AnnCDdEBKqk",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e13",
    "code": "S05E13",
    "season": 5,
    "number": 13,
    "name": "To'hajiilee",
    "airdate": "2013-09-08",
    "runtime": 60,
    "summary": "Things heat up for Walt in unexpected ways.",
    "image": "images/episodes/s05e13.jpg",
    "video": {
      "id": "j0X0Hf1U9so",
      "kind": "Teaser"
    }
  },
  {
    "id": "s05e14",
    "code": "S05E14",
    "season": 5,
    "number": 14,
    "name": "Ozymandias",
    "airdate": "2013-09-15",
    "runtime": 60,
    "summary": "Everyone copes with radically changed circumstances.",
    "image": "images/episodes/s05e14.jpg",
    "video": {
      "id": "W1-BobfHVIc",
      "kind": "Official scene"
    }
  },
  {
    "id": "s05e15",
    "code": "S05E15",
    "season": 5,
    "number": 15,
    "name": "Granite State",
    "airdate": "2013-09-22",
    "runtime": 60,
    "summary": "Events set in motion long ago move toward a conclusion.",
    "image": "images/episodes/s05e15.jpg",
    "video": {
      "id": "d7IxO7nQPv8",
      "kind": "Official scene"
    }
  },
  {
    "id": "s05e16",
    "code": "S05E16",
    "season": 5,
    "number": 16,
    "name": "Felina",
    "airdate": "2013-09-29",
    "runtime": 60,
    "summary": "The acclaimed crime drama comes to a close in the series finale.",
    "image": "images/episodes/s05e16.jpg",
    "video": {
      "id": "pJj5MbGjtU0",
      "kind": "Teaser"
    }
  }
];

export const episodes = raw.map((episode) => ({
  ...episode,
  image: episode.image ? img(episode.image) : null,
}));

export const seasonNumbers = [...new Set(episodes.map((episode) => episode.season))];

export const episodesBySeason = (season) =>
  episodes.filter((episode) => episode.season === season);

export const SEASON_COUNT = seasonNumbers.length;

export const EPISODE_COUNT = episodes.length;

export const youtubeSearchUrl = (episode) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `Breaking Bad ${episode.code} ${episode.name} official scene`
  )}`;

export const youtubeEmbedUrl = (id) =>
  `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&autoplay=1`;
