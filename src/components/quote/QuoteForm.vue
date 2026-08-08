<script setup lang="ts">
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { useRouter } from "vue-router";
import AppButton from "@/components/ui/AppButton.vue";
import FormField from "@/components/ui/FormField.vue";
import TextInput from "@/components/ui/TextInput.vue";
import SelectInput from "@/components/ui/SelectInput.vue";
import { quoteSchema, DEADLINE_LABELS } from "@/lib/quote-schema";
import { maskCnpj, maskPhone } from "@/lib/mask";
import { useQuoteStore } from "@/stores/quote";

const router = useRouter();
const quote = useQuoteStore();

const { defineField, handleSubmit, errors, isSubmitting } = useForm({
  validationSchema: toTypedSchema(quoteSchema),
  initialValues: { deadline: "padrao" },
});

const [company, companyAttrs] = defineField("company");
const [cnpj, cnpjAttrs] = defineField("cnpj");
const [contact, contactAttrs] = defineField("contact");
const [email, emailAttrs] = defineField("email");
const [phone, phoneAttrs] = defineField("phone");
const [deadline, deadlineAttrs] = defineField("deadline");
const [notes, notesAttrs] = defineField("notes");

const onCnpjInput = (value: string) => {
  cnpj.value = maskCnpj(value);
};

const onPhoneInput = (value: string) => {
  phone.value = maskPhone(value);
};

const onSubmit = handleSubmit(async () => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const code = `RFQ-${Math.floor(1000 + Math.random() * 9000)}`;
  quote.clear();
  router.push(`/cotacao/enviada/${code}`);
});
</script>

<template>
  <form class="space-y-5" novalidate @submit="onSubmit">
    <div class="grid gap-4 border border-line bg-panel p-5 sm:grid-cols-2">
      <FormField label="Razão social" name="company" :error="errors.company" class="sm:col-span-2">
        <template #company>
          <TextInput
            id="company"
            v-model="company"
            v-bind="companyAttrs"
            :invalid="Boolean(errors.company)"
          />
        </template>
      </FormField>

      <FormField label="CNPJ" name="cnpj" :error="errors.cnpj">
        <template #cnpj>
          <TextInput
            id="cnpj"
            :model-value="cnpj"
            v-bind="cnpjAttrs"
            placeholder="00.000.000/0000-00"
            :invalid="Boolean(errors.cnpj)"
            @update:model-value="onCnpjInput"
          />
        </template>
      </FormField>

      <FormField label="Responsável" name="contact" :error="errors.contact">
        <template #contact>
          <TextInput
            id="contact"
            v-model="contact"
            v-bind="contactAttrs"
            :invalid="Boolean(errors.contact)"
          />
        </template>
      </FormField>

      <FormField label="E-mail" name="email" :error="errors.email">
        <template #email>
          <TextInput
            id="email"
            v-model="email"
            v-bind="emailAttrs"
            type="email"
            :invalid="Boolean(errors.email)"
          />
        </template>
      </FormField>

      <FormField label="Telefone" name="phone" :error="errors.phone">
        <template #phone>
          <TextInput
            id="phone"
            :model-value="phone"
            v-bind="phoneAttrs"
            placeholder="(85) 3000-0000"
            :invalid="Boolean(errors.phone)"
            @update:model-value="onPhoneInput"
          />
        </template>
      </FormField>

      <FormField label="Prazo" name="deadline" :error="errors.deadline" class="sm:col-span-2">
        <template #deadline>
          <SelectInput id="deadline" v-model="deadline" v-bind="deadlineAttrs">
            <option v-for="(label, value) in DEADLINE_LABELS" :key="value" :value="value">
              {{ label }}
            </option>
          </SelectInput>
        </template>
      </FormField>

      <FormField
        label="Observações"
        name="notes"
        :error="errors.notes"
        hint="Aplicação, norma exigida ou prazo específico (opcional)"
        class="sm:col-span-2"
      >
        <template #notes>
          <textarea
            id="notes"
            v-model="notes"
            v-bind="notesAttrs"
            class="min-h-24 w-full resize-y rounded-panel border border-line bg-panel px-3 py-2 text-sm text-blueprint focus:border-blueprint-600 focus:outline-none"
          />
        </template>
      </FormField>
    </div>

    <AppButton type="submit" size="lg" :disabled="isSubmitting || quote.lines.length === 0">
      {{ isSubmitting ? "Enviando solicitação" : "Enviar solicitação de orçamento" }}
    </AppButton>
  </form>
</template>
