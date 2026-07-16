import{i as e}from"./preload-helper-MclHqJXp.js";import{_ as t}from"./iframe-B_teTJ93.js";var n=e((()=>{})),r,i,a=e((()=>{r=t(),n(),i=({label:e,size:t=`large`,disabled:n=!1,loading:i=!1,icon:a=!1,fullWidth:o=!1,...s})=>(0,r.jsx)(`button`,{type:`button`,className:[`zds-button-primary`,`zds-button-primary--${t}`,i?`zds-button-primary--loading`:``,o?`zds-button-primary--full`:``].filter(Boolean).join(` `),disabled:n||i,...s,children:i?(0,r.jsx)(`span`,{className:`zds-button-primary__spinner`,"aria-label":`Loading`}):(0,r.jsxs)(r.Fragment,{children:[a&&(0,r.jsx)(`svg`,{className:`zds-button-primary__icon`,width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,"aria-hidden":`true`,children:(0,r.jsx)(`path`,{d:`M8 0l1.9 6.1L16 8l-6.1 1.9L8 16l-1.9-6.1L0 8l6.1-1.9L8 0z`})}),e]})}),i.__docgenInfo={description:`Primary Button — the main call to action.

Mirrors the Figma component \`Button\` (Type=primary):
pill shape, 16px label, 8px gap, 16/10px padding, 56/44px heights.`,methods:[],displayName:`PrimaryButton`,props:{label:{required:!0,tsType:{name:`string`},description:`Button label`},size:{required:!1,tsType:{name:`union`,raw:`'large' | 'medium'`,elements:[{name:`literal`,value:`'large'`},{name:`literal`,value:`'medium'`}]},description:`Size variant — large: 56px, medium: 44px (Figma: Size)`,defaultValue:{value:`'large'`,computed:!1}},disabled:{required:!1,tsType:{name:`boolean`},description:`Disabled state (Figma: State=disabled)`,defaultValue:{value:`false`,computed:!1}},loading:{required:!1,tsType:{name:`boolean`},description:`Loading state — shows spinner, hides label (Figma: State=loading)`,defaultValue:{value:`false`,computed:!1}},icon:{required:!1,tsType:{name:`boolean`},description:`Leading icon (Figma: Icon=true)`,defaultValue:{value:`false`,computed:!1}},fullWidth:{required:!1,tsType:{name:`boolean`},description:`Stretch to fill the container width`,defaultValue:{value:`false`,computed:!1}},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Click handler`}}}})),o,s,c,l,u,d,f,p;e((()=>{a(),{fn:o}=__STORYBOOK_MODULE_TEST__,s={title:`Components/PrimaryButton`,component:i,parameters:{layout:`centered`,design:{type:`figma`,url:`https://www.figma.com/design/JvavF1DtzOUOqSmv6QUTML/zeroheight--Community-?node-id=17-63`}},tags:[`autodocs`],args:{onClick:o()}},c={args:{label:`Action`,size:`large`}},l={args:{label:`Action`,size:`large`,icon:!0}},u={args:{label:`Action`,size:`medium`}},d={args:{label:`Action`,size:`large`,disabled:!0}},f={args:{label:`Action`,size:`large`,loading:!0}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Action',
    size: 'large'
  }
}`,...c.parameters?.docs?.source},description:{story:`Type=primary, State=default, Size=large`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Action',
    size: 'large',
    icon: true
  }
}`,...l.parameters?.docs?.source},description:{story:`Type=primary, State=default, Size=large, Icon=true`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Action',
    size: 'medium'
  }
}`,...u.parameters?.docs?.source},description:{story:`Type=primary, State=default, Size=medium`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Action',
    size: 'large',
    disabled: true
  }
}`,...d.parameters?.docs?.source},description:{story:`Type=primary, State=disabled`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Action',
    size: 'large',
    loading: true
  }
}`,...f.parameters?.docs?.source},description:{story:`Type=primary, State=loading`,...f.parameters?.docs?.description}}},p=[`Large`,`WithIcon`,`Medium`,`Disabled`,`Loading`]}))();export{d as Disabled,c as Large,f as Loading,u as Medium,l as WithIcon,p as __namedExportsOrder,s as default};