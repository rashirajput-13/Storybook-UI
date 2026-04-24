import React from "react";

import Card from "../../pods-components/Card/Card";
import { HeaderDefault } from "../../pods-components/Header/Header";
import List from "../../pods-components/List/List";
import ListItem from "../../pods-components/List/ListItem";
import PaymentsContactGrid from "../../pods-components/PaymentsContactGrid/PaymentsContactGrid";
import Search from "../../pods-components/Search/Search";

import s from "./ContactPickerDoubleChecker.module.scss";

export interface ContactSuggestion {
  name: string;
  initials: string;
  imgSrc?: string;
}

export interface ContactItem {
  name: string;
  phone: string;
  initials: string;
}

export interface ContactPickerDoubleCheckerProps {
  onBack?: () => void;
  onSelectContact?: (contact: ContactItem | ContactSuggestion) => void;
  suggestions?: ContactSuggestion[];
  contacts?: ContactItem[];
}

const DEFAULT_SUGGESTIONS: ContactSuggestion[] = [
  { name: "Aastha Bhat", initials: "AB" },
  { name: "Deepa", initials: "DE" },
  { name: "Amit Beta", initials: "AM" },
  { name: "Devika", initials: "DV" },
  { name: "Rahul", initials: "RA" },
  { name: "Devika", initials: "DV" },
  { name: "Sukhi Maid", initials: "SM" },
  { name: "Aastha Bhat", initials: "AB" },
];

const DEFAULT_CONTACTS: ContactItem[] = [
  { name: "Aastha Bhat", phone: "9727344555", initials: "VS" },
  { name: "Rahul", phone: "9727344555", initials: "VS" },
  { name: "Sonia Patel", phone: "9727344556", initials: "VS" },
  { name: "Anil Kumar", phone: "9727344557", initials: "VS" },
  { name: "Meera Singh", phone: "9727344558", initials: "VS" },
  { name: "Ravi Sharma", phone: "9727344559", initials: "VS" },
  { name: "Nisha Rani", phone: "9727344560", initials: "VS" },
  { name: "Deepak Joshi", phone: "9727344561", initials: "VS" },
];

const INITIALS_COLORS: Array<
  "lavender" | "water" | "pepperMint" | "frostedMint" | "sprout" | "earlyDawn" | "wheatField" | "mistyRose"
> = ["lavender", "water", "pepperMint", "frostedMint", "sprout", "earlyDawn", "wheatField", "mistyRose"];

const ContactPickerDoubleChecker: React.FC<ContactPickerDoubleCheckerProps> = ({
  onBack,
  onSelectContact,
  suggestions = DEFAULT_SUGGESTIONS,
  contacts = DEFAULT_CONTACTS,
}) => {
  return (
    <div className={s.root} data-testid="contact-picker-double-checker">
      <div className={s.scroll}>
        <div className={s.header}>
          <HeaderDefault
            size="large"
            showBack
            onBackClick={onBack}
            customClass={s.headerBackOnly}
          />
          <div className={s.headerContent}>
            <h1 className={s.headerTitle}>
              Select a Trusted{" "}
              <span className={s.headerTitleHighlightDouble}>Double</span>{" "}
              <span className={s.headerTitleHighlightChecker}>Checker</span>
            </h1>
            <p className={s.headerSubtitle}>
              Double check your risky payments &amp; save yourself from scams
            </p>
          </div>
        </div>

        {/* Search bar */}
        <div className={s.searchWrap}>
          <Search
            label="Search For Name or Mobile no."
            showDismissIcon={false}
          />
        </div>

        {/* Suggestions */}
        <section className={s.section}>
          <h2 className={s.sectionTitle}>Suggestions</h2>
          <PaymentsContactGrid
            className={s.suggestionsGridComponent}
            cardClassName={s.suggestionsGridCard}
            columnsPerRow={4}
            items={suggestions.map((sug, i) => ({
              id: `${sug.name}-${i}`,
              variant: "initials" as const,
              label: sug.name,
              initials: sug.initials,
              initialsColor: INITIALS_COLORS[i % INITIALS_COLORS.length],
              onClick: () => onSelectContact?.(sug),
            }))}
          />
        </section>

        {/* All Contacts */}
        <section className={s.section}>
          <h2 className={s.sectionTitle}>All Contacts</h2>
          <Card customClass={s.contactsCard}>
            <List>
              {contacts.map((contact, i) => (
                <ListItem
                  key={`${contact.phone}-${i}`}
                  id={`${contact.phone}-${i}`}
                  primary={contact.name}
                  secondary={contact.phone}
                  leading={{
                    type: "avatar",
                    size: "regular",
                    avatar: {
                      type: "initials",
                      avatarInitials: {
                        initials: contact.initials,
                        initialsColor: "deterministic",
                      },
                    },
                  }}
                  separator={i !== contacts.length - 1}
                  onClick={() => onSelectContact?.(contact)}
                />
              ))}
            </List>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default React.memo(ContactPickerDoubleChecker);
