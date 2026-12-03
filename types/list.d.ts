import Vue, { VNode } from 'vue';

export declare class List extends Vue {
  /** 与单独导出的 ListItem 使用同一组件。 */
  static Item: typeof ListItem;

  border?: boolean;
  /** 列表项的布局方向，默认为 horizontal。 */
  itemLayout?: 'horizontal' | 'vertical';
  /** 设置 header 插槽后优先显示插槽内容。 */
  header?: string;
  /** 设置 footer 插槽后优先显示插槽内容。 */
  footer?: string;
  /** 显示加载指示器，spin 插槽可自定义其内容。 */
  loading?: boolean;
  size?: 'small' | 'default' | 'large';
  /** 是否显示列表项之间的分隔线，默认为 true。 */
  split?: boolean;

  readonly $slots: Vue['$slots'] & {
    default?: VNode[];
    header?: VNode[];
    footer?: VNode[];
    spin?: VNode[];
  };
}

export declare class ListItem extends Vue {
  /** 与单独导出的 ListItemMeta 使用同一组件。 */
  static Meta: typeof ListItemMeta;

  readonly $slots: Vue['$slots'] & {
    default?: VNode[];
    action?: VNode[];
    extra?: VNode[];
  };
}

export declare class ListItemMeta extends Vue {
  /** 头像图片地址，avatar 插槽可替换头像。 */
  avatar?: string;
  title?: string;
  description?: string;

  readonly $slots: Vue['$slots'] & {
    avatar?: VNode[];
    title?: VNode[];
    description?: VNode[];
  };
}
